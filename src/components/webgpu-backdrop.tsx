'use client';

import { useEffect, useRef } from 'react';

/* Minimal WebGPU types so we stay zero-dependency (no @webgpu/types needed). */
interface GPUAdapterLike {
  requestDevice(): Promise<GPUDeviceLike>;
}
interface GPUDeviceLike {
  queue: {
    writeBuffer(buffer: GPUBufferLike, offset: number, data: ArrayBufferView): void;
    submit(commands: unknown[]): void;
  };
  createBuffer(desc: { size: number; usage: number }): GPUBufferLike;
  createShaderModule(desc: { code: string }): unknown;
  createRenderPipeline(desc: unknown): unknown;
  createBindGroup(desc: unknown): unknown;
  createCommandEncoder(): {
    beginRenderPass(desc: unknown): {
      setPipeline(p: unknown): void;
      setBindGroup(index: number, bg: unknown): void;
      draw(vertexCount: number): void;
      end(): void;
    };
    finish(): unknown;
  };
  destroy?(): void;
}
interface GPUBufferLike {
  destroy?(): void;
}
interface GPUCanvasContextLike {
  configure(desc: { device: GPUDeviceLike; format: string; alphaMode?: string }): void;
  getCurrentTexture(): { createView(): unknown };
}
interface NavigatorGPULike {
  gpu?: {
    requestAdapter(): Promise<GPUAdapterLike | null>;
    getPreferredCanvasFormat(): string;
  };
}

const WGSL_SHADER = /* wgsl */ `
struct Uniforms {
  resolution: vec2f,
  time: f32,
  darkMode: f32,
  pointer: vec2f,
  _pad: vec2f,
};

@group(0) @binding(0) var<uniform> u: Uniforms;

struct VertexOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) idx: u32) -> VertexOut {
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -1.0),
    vec2f( 3.0, -1.0),
    vec2f(-1.0,  3.0)
  );
  var out: VertexOut;
  let p = positions[idx];
  out.pos = vec4f(p, 0.0, 1.0);
  out.uv = p * 0.5 + vec2f(0.5, 0.5);
  return out;
}

fn flow(p: vec2f, t: f32) -> f32 {
  var q = p;
  var acc = 0.0;
  acc += sin(q.x * 1.4 + t * 0.36 + cos(q.y * 1.2 - t * 0.24));
  q = vec2f(q.x * 1.35 - q.y * 0.55, q.x * 0.55 + q.y * 1.35);
  acc += 0.55 * sin(q.y * 1.7 - t * 0.28 + sin(q.x * 1.45 + t * 0.19));
  q = vec2f(q.x * 1.25 + q.y * 0.45, -q.x * 0.45 + q.y * 1.25);
  acc += 0.3 * cos(q.x * 2.1 + q.y * 1.6 + t * 0.22);
  return acc * 0.5 + 0.5;
}

@fragment
fn fs_main(in: VertexOut) -> @location(0) vec4f {
  let aspect = u.resolution.x / max(u.resolution.y, 1.0);
  var p = vec2f((in.uv.x - 0.5) * aspect, in.uv.y - 0.5);
  // Subtle pointer parallax
  let ptr = (u.pointer - vec2f(0.5, 0.5)) * vec2f(aspect, 1.0);
  p -= ptr * 0.08;

  let t = u.time;
  let f1 = flow(p * 1.15 + vec2f(0.0, 0.25), t);
  let f2 = flow(p * 1.65 - vec2f(0.4, 0.1), -t * 0.72);

  // Soft vertical vignette so the shader fades seamlessly into page bg
  let topMask = smoothstep(-0.62, 0.28, in.uv.y - 0.18);
  let edgeFade = smoothstep(1.35, 0.12, length(p * vec2f(0.75, 1.05)));
  let ptrGlow = exp(-dot(p - ptr * 0.45, p - ptr * 0.45) * 3.8);

  // Luminous flowing aurora ribbons
  let ribbon1 = smoothstep(0.32, 0.88, f1) * 0.68;
  let ribbon2 = smoothstep(0.42, 0.94, f2) * 0.48;
  let waveLine = exp(-pow(abs(in.uv.y - (0.36 + 0.055 * sin(p.x * 2.4 + t * 0.55) + 0.028 * cos(p.x * 4.2 - t * 0.38))), 1.35) * 42.0);

  let sageDark = vec3f(0.404, 0.659, 0.620);     // #67A89E
  let slateDark = vec3f(0.247, 0.396, 0.494);    // #3F657E
  let mistDark = vec3f(0.62, 0.84, 0.80);        // soft specular highlight

  let darkAlpha = clamp((ribbon1 * 0.22 + ribbon2 * 0.15 + waveLine * 0.22 + ptrGlow * 0.14) * topMask * edgeFade, 0.0, 0.55);
  let darkCol = mix(slateDark, sageDark, clamp(f1 * 0.75 + f2 * 0.25, 0.0, 1.0)) + mistDark * (waveLine * 0.42 + ptrGlow * 0.18);

  let sageLight = vec3f(0.137, 0.380, 0.349);    // #236159
  let slateLight = vec3f(0.275, 0.447, 0.569);   // #467291
  let lightAlpha = clamp((ribbon1 * 0.11 + ribbon2 * 0.08 + waveLine * 0.11 + ptrGlow * 0.08) * topMask * edgeFade, 0.0, 0.28);
  let lightCol = mix(slateLight, sageLight, f1);

  let col = mix(lightCol, darkCol, u.darkMode);
  let alpha = mix(lightAlpha, darkAlpha, u.darkMode);
  return vec4f(col * alpha, alpha);
}
`;

const GLSL_VERT = `#version 300 es
out vec2 vUv;
void main() {
  vec2 pos = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
  vUv = pos * 0.5 + 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}`;

const GLSL_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uDark;
uniform vec2 uPtr;

float flow(vec2 p, float t) {
  vec2 q = p;
  float acc = 0.0;
  acc += sin(q.x * 1.4 + t * 0.36 + cos(q.y * 1.2 - t * 0.24));
  q = vec2(q.x * 1.35 - q.y * 0.55, q.x * 0.55 + q.y * 1.35);
  acc += 0.55 * sin(q.y * 1.7 - t * 0.28 + sin(q.x * 1.45 + t * 0.19));
  q = vec2(q.x * 1.25 + q.y * 0.45, -q.x * 0.45 + q.y * 1.25);
  acc += 0.3 * cos(q.x * 2.1 + q.y * 1.6 + t * 0.22);
  return acc * 0.5 + 0.5;
}

void main() {
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);
  vec2 ptr = (uPtr - 0.5) * vec2(aspect, 1.0);
  p -= ptr * 0.08;

  float f1 = flow(p * 1.15 + vec2(0.0, 0.25), uTime);
  float f2 = flow(p * 1.65 - vec2(0.4, 0.1), -uTime * 0.72);

  float topMask = smoothstep(-0.62, 0.28, vUv.y - 0.18);
  float edgeFade = smoothstep(1.35, 0.12, length(p * vec2(0.75, 1.05)));
  float ptrGlow = exp(-dot(p - ptr * 0.45, p - ptr * 0.45) * 3.8);

  float ribbon1 = smoothstep(0.32, 0.88, f1) * 0.68;
  float ribbon2 = smoothstep(0.42, 0.94, f2) * 0.48;
  float waveLine = exp(-pow(abs(vUv.y - (0.36 + 0.055 * sin(p.x * 2.4 + uTime * 0.55) + 0.028 * cos(p.x * 4.2 - uTime * 0.38))), 1.35) * 42.0);

  vec3 sageDark = vec3(0.404, 0.659, 0.620);
  vec3 slateDark = vec3(0.247, 0.396, 0.494);
  vec3 mistDark = vec3(0.62, 0.84, 0.80);
  float darkAlpha = clamp((ribbon1 * 0.22 + ribbon2 * 0.15 + waveLine * 0.22 + ptrGlow * 0.14) * topMask * edgeFade, 0.0, 0.55);
  vec3 darkCol = mix(slateDark, sageDark, clamp(f1 * 0.75 + f2 * 0.25, 0.0, 1.0)) + mistDark * (waveLine * 0.42 + ptrGlow * 0.18);

  vec3 sageLight = vec3(0.137, 0.380, 0.349);
  vec3 slateLight = vec3(0.275, 0.447, 0.569);
  float lightAlpha = clamp((ribbon1 * 0.11 + ribbon2 * 0.08 + waveLine * 0.11 + ptrGlow * 0.08) * topMask * edgeFade, 0.0, 0.28);
  vec3 lightCol = mix(slateLight, sageLight, f1);

  vec3 col = mix(lightCol, darkCol, uDark);
  float alpha = mix(lightAlpha, darkAlpha, uDark);
  fragColor = vec4(col * alpha, alpha);
}`;

const GPUBufferUsage_UNIFORM = 0x0040;
const GPUBufferUsage_COPY_DST = 0x0008;

export function WebGPUBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let rafId = 0;
    let cleanupGpu: (() => void) | null = null;
    let renderFrame: ((timeSec: number) => void) | null = null;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedQuery.matches;
    let isInView = true;
    let isDocVisible = document.visibilityState !== 'hidden';
    let animTime = 0;
    let lastFrameNow = performance.now();

    const pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };
    let isDark = document.documentElement.classList.contains('dark') ? 1 : 0;
    let canvasRect = canvas.getBoundingClientRect();

    const canRender = () => !disposed && isInView && isDocVisible && renderFrame !== null;
    const shouldAnimate = () => canRender() && !prefersReduced;

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!canRender() || !renderFrame) return;

      const dt = Math.min(0.1, Math.max(0, (now - lastFrameNow) * 0.001));
      lastFrameNow = now;
      if (!prefersReduced) {
        animTime += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.045;
        pointer.y += (pointer.ty - pointer.y) * 0.045;
      }

      renderFrame(prefersReduced ? 1.2 : animTime);

      if (shouldAnimate()) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleAnimation = () => {
      if (rafId !== 0 || !shouldAnimate()) return;
      lastFrameNow = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const scheduleSingleDraw = () => {
      if (rafId !== 0 || !canRender()) return;
      lastFrameNow = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (!canRender()) {
        stopLoop();
        return;
      }
      if (prefersReduced) {
        stopLoop();
        scheduleSingleDraw();
      } else {
        scheduleAnimation();
      }
    };

    const updateRect = () => {
      canvasRect = canvas.getBoundingClientRect();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || !isInView || !isDocVisible) return;
      if (canvasRect.width <= 0 || canvasRect.height <= 0) return;
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - canvasRect.left) / canvasRect.width));
      pointer.ty = Math.min(1, Math.max(0, 1 - (e.clientY - canvasRect.top) / canvasRect.height));
    };

    const resize = () => {
      canvasRect = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.75;
      const nextWidth = Math.max(2, Math.floor(canvasRect.width * scale));
      const nextHeight = Math.max(2, Math.floor(canvasRect.height * scale));
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        if (prefersReduced) {
          scheduleSingleDraw();
        }
      }
    };

    const onReducedChange = () => {
      prefersReduced = reducedQuery.matches;
      syncPlayback();
    };

    const onVisibilityChange = () => {
      isDocVisible = document.visibilityState !== 'hidden';
      syncPlayback();
    };

    const themeObs = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains('dark') ? 1 : 0;
      if (nextDark !== isDark) {
        isDark = nextDark;
        if (prefersReduced) {
          scheduleSingleDraw();
        }
      }
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const intersectionObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (isInView) {
          updateRect();
        }
        syncPlayback();
      },
      { threshold: 0 },
    );
    intersectionObs.observe(canvas);

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(canvas);
    resize();

    reducedQuery.addEventListener('change', onReducedChange);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    async function initWebGPU(): Promise<boolean> {
      const nav = navigator as NavigatorGPULike;
      if (!nav.gpu || !canvas) return false;
      let device: GPUDeviceLike | null = null;
      let uniformBuffer: GPUBufferLike | null = null;
      try {
        const adapter = await nav.gpu.requestAdapter();
        if (!adapter || disposed) return false;
        device = await adapter.requestDevice();
        if (disposed) {
          device.destroy?.();
          return false;
        }
        const ctx = canvas.getContext('webgpu') as unknown as GPUCanvasContextLike | null;
        if (!ctx) {
          device.destroy?.();
          return false;
        }

        const format = nav.gpu.getPreferredCanvasFormat();
        ctx.configure({ device, format, alphaMode: 'premultiplied' });

        const module = device.createShaderModule({ code: WGSL_SHADER });
        uniformBuffer = device.createBuffer({
          size: 32,
          usage: GPUBufferUsage_UNIFORM | GPUBufferUsage_COPY_DST,
        });

        const pipeline = device.createRenderPipeline({
          layout: 'auto',
          vertex: { module, entryPoint: 'vs_main' },
          fragment: { module, entryPoint: 'fs_main', targets: [{ format }] },
          primitive: { topology: 'triangle-list' },
        }) as { getBindGroupLayout(index: number): unknown };

        const bindGroup = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
        });

        const uniforms = new Float32Array(8);
        const gpuDevice = device;
        const gpuBuffer = uniformBuffer;

        renderFrame = (timeSec: number) => {
          uniforms[0] = canvas.width;
          uniforms[1] = canvas.height;
          uniforms[2] = timeSec;
          uniforms[3] = isDark;
          uniforms[4] = pointer.x;
          uniforms[5] = pointer.y;
          gpuDevice.queue.writeBuffer(gpuBuffer, 0, uniforms);

          const encoder = gpuDevice.createCommandEncoder();
          const pass = encoder.beginRenderPass({
            colorAttachments: [
              {
                view: ctx.getCurrentTexture().createView(),
                clearValue: { r: 0, g: 0, b: 0, a: 0 },
                loadOp: 'clear',
                storeOp: 'store',
              },
            ],
          });
          pass.setPipeline(pipeline);
          pass.setBindGroup(0, bindGroup);
          pass.draw(3);
          pass.end();
          gpuDevice.queue.submit([encoder.finish()]);
        };

        canvas.dataset.renderer = 'webgpu';
        cleanupGpu = () => {
          gpuBuffer.destroy?.();
          gpuDevice.destroy?.();
        };
        syncPlayback();
        return true;
      } catch {
        uniformBuffer?.destroy?.();
        device?.destroy?.();
        return false;
      }
    }

    function initWebGL2(): boolean {
      if (!canvas) return false;
      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
      if (!gl) return false;

      const compile = (type: number, src: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, GLSL_VERT);
      const fs = compile(gl.FRAGMENT_SHADER, GLSL_FRAG);
      if (!vs || !fs) {
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
        return false;
      }

      const program = gl.createProgram();
      if (!program) {
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        return false;
      }
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        return false;
      }

      gl.useProgram(program);
      const uRes = gl.getUniformLocation(program, 'uRes');
      const uTime = gl.getUniformLocation(program, 'uTime');
      const uDark = gl.getUniformLocation(program, 'uDark');
      const uPtr = gl.getUniformLocation(program, 'uPtr');
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);

      renderFrame = (timeSec: number) => {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, timeSec);
        gl.uniform1f(uDark, isDark);
        gl.uniform2f(uPtr, pointer.x, pointer.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      canvas.dataset.renderer = 'webgl2';
      cleanupGpu = () => {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
      syncPlayback();
      return true;
    }

    initWebGPU().then((ok) => {
      if (!ok && !disposed) {
        initWebGL2();
      }
    });

    return () => {
      disposed = true;
      stopLoop();
      renderFrame = null;
      themeObs.disconnect();
      intersectionObs.disconnect();
      resizeObs.disconnect();
      reducedQuery.removeEventListener('change', onReducedChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('pointermove', onPointerMove);
      cleanupGpu?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[920px] w-full opacity-95 transition-opacity duration-700"
    />
  );
}
