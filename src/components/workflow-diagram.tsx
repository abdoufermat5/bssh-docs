import type { Locale } from '@/lib/i18n';
import {
  SketchArrow,
  SketchBox,
  SketchCanvas,
  SketchDiamond,
  SketchZone,
} from '@/components/sketch-svg';
import { WORKFLOW_COPY, type WorkflowVariant } from '@/components/workflow-diagram-copy';

export function WorkflowDiagram({
  variant,
  locale = 'en',
}: {
  variant: WorkflowVariant;
  locale?: Locale;
}) {
  const all = WORKFLOW_COPY[locale] ?? WORKFLOW_COPY.en;

  if (variant === 'scheduler') {
    const c = all.scheduler;
    const id = `wf-sched-${locale}`;
    return (
      <SketchCanvas id={id} title={c.title} subtitle={c.subtitle} width={880} height={336}>
        <SketchZone x={18} y={24} w={194} h={286} label={c.triggersZone} tone="neutral" seed={11} />
        <SketchBox canvasId={id} x={33} y={54} w={164} h={64} title={c.inAppTitle} sub={c.inAppSub} tone="sage" seed={12} />
        <SketchBox canvasId={id} x={33} y={136} w={164} h={64} title={c.osTimerTitle} sub={c.osTimerSub} tone="neutral" seed={13} />
        <SketchBox canvasId={id} x={33} y={218} w={164} h={64} title={c.manualTitle} sub={c.manualSub} tone="neutral" seed={14} />

        <SketchArrow x1={197} y1={86} x2={246} y2={140} bend={-8} tone="sage" seed={15} />
        <SketchArrow x1={197} y1={168} x2={246} y2={158} bend={0} tone="neutral" seed={16} />
        <SketchArrow x1={197} y1={250} x2={246} y2={176} bend={8} tone="neutral" seed={17} />

        <SketchBox
          canvasId={id}
          x={250}
          y={114}
          w={158}
          h={88}
          tag={c.engineTag}
          title={c.engineTitle}
          sub={c.engineSub}
          tone="sage"
          hatch
          seed={18}
        />

        <SketchArrow x1={408} y1={158} x2={444} y2={158} tone="sage" seed={19} />

        <SketchDiamond canvasId={id} cx={506} cy={158} rx={60} ry={44} title={c.guardTitle} sub={c.guardSub} tone="warn" seed={20} />

        <SketchArrow x1={566} y1={146} x2={646} y2={82} bend={-14} label={c.allowLabel} labelDy={-12} tone="ok" seed={21} />
        <SketchArrow x1={506} y1={202} x2={506} y2={236} label={c.blockLabel} labelDx={46} labelDy={0} tone="danger" dashed seed={22} />

        <SketchBox canvasId={id} x={418} y={240} w={176} h={60} title={c.blockedTitle} sub={c.blockedSub} tone="danger" dashed seed={26} />

        <SketchBox
          canvasId={id}
          x={650}
          y={34}
          w={208}
          h={84}
          tag={c.execTag}
          title={c.execTitle}
          sub={c.execSub}
          tone="ok"
          hatch
          seed={23}
        />

        <SketchArrow x1={754} y1={118} x2={754} y2={144} tone="sage" seed={24} />
        <SketchBox canvasId={id} x={650} y={148} w={208} h={60} title={c.logsTitle} sub={c.logsSub} tone="sage" seed={25} />

        <SketchArrow x1={754} y1={208} x2={754} y2={236} tone="warn" dashed seed={27} />
        <SketchBox canvasId={id} x={650} y={240} w={208} h={60} title={c.notifyTitle} sub={c.notifySub} tone="warn" seed={28} />
      </SketchCanvas>
    );
  }

  if (variant === 'ai-mcp') {
    const c = all['ai-mcp'];
    const id = `wf-mcp-${locale}`;
    return (
      <SketchCanvas id={id} title={c.title} subtitle={c.subtitle} width={880} height={320}>
        <SketchBox
          canvasId={id}
          x={22}
          y={114}
          w={164}
          h={88}
          tag={c.agentTag}
          title={c.agentTitle}
          sub={c.agentSub}
          tone="sage"
          hatch
          seed={31}
        />

        <SketchArrow x1={186} y1={158} x2={232} y2={158} tone="sage" seed={32} />

        <SketchZone x={222} y={24} w={406} h={272} label={c.jailZone} tone="warn" seed={33} />

        <SketchBox canvasId={id} x={238} y={118} w={152} h={80} title={c.astTitle} sub={c.astSub} tone="neutral" seed={34} />
        <SketchArrow x1={390} y1={158} x2={428} y2={158} tone="neutral" seed={35} />
        <SketchDiamond canvasId={id} cx={488} cy={158} rx={58} ry={44} title={c.decisionTitle} sub={c.decisionSub} tone="warn" seed={36} />

        <SketchArrow x1={546} y1={134} x2={666} y2={92} bend={-16} label={c.readonlyLabel} labelDy={-12} tone="ok" seed={37} />
        <SketchArrow x1={488} y1={202} x2={488} y2={224} label={c.mutateLabel} labelDx={50} labelDy={2} tone="warn" seed={38} />

        <SketchBox canvasId={id} x={392} y={228} w={218} h={54} title={c.approveTitle} sub={c.approveSub} tone="warn" hatch seed={39} />
        <SketchArrow x1={610} y1={254} x2={668} y2={122} bend={18} tone="warn" seed={40} />

        <SketchBox
          canvasId={id}
          x={670}
          y={48}
          w={188}
          h={86}
          tag={c.execTag}
          title={c.execTitle}
          sub={c.execSub}
          tone="ok"
          hatch
          seed={41}
        />

        <SketchArrow x1={764} y1={134} x2={764} y2={182} tone="sage" seed={42} />

        <SketchBox canvasId={id} x={670} y={186} w={188} h={78} title={c.handoffTitle} sub={c.handoffSub} tone="sage" seed={43} />
      </SketchCanvas>
    );
  }

  if (variant === 'ai-assistant') {
    const c = all['ai-assistant'];
    const id = `wf-assist-${locale}`;
    return (
      <SketchCanvas id={id} title={c.title} subtitle={c.subtitle} width={880} height={310}>
        <SketchBox canvasId={id} x={24} y={30} w={210} h={84} tag={c.termTag} title={c.termTitle} sub={c.termSub} tone="neutral" seed={51} />
        <SketchArrow x1={234} y1={72} x2={324} y2={72} tone="warn" seed={52} />

        <SketchBox canvasId={id} x={328} y={30} w={224} h={84} tag={c.redactTag} title={c.redactTitle} sub={c.redactSub} tone="warn" hatch seed={53} />
        <SketchArrow x1={552} y1={72} x2={642} y2={72} tone="sage" seed={54} />

        <SketchBox canvasId={id} x={646} y={30} w={210} h={84} tag={c.llmTag} title={c.llmTitle} sub={c.llmSub} tone="sage" hatch seed={55} />

        <SketchArrow x1={690} y1={114} x2={472} y2={182} bend={18} tone="sage" seed={56} />

        <SketchDiamond canvasId={id} cx={440} cy={226} rx={68} ry={46} title={c.gateTitle} sub={c.gateSub} tone="warn" seed={57} />

        <SketchArrow x1={372} y1={226} x2={252} y2={226} label={c.autoLabel} labelDy={-14} tone="ok" seed={58} />
        <SketchArrow x1={508} y1={226} x2={628} y2={226} label={c.askLabel} labelDy={-14} tone="warn" dashed seed={59} />

        <SketchBox canvasId={id} x={24} y={188} w={224} h={76} title={c.currentTitle} sub={c.currentSub} tone="ok" seed={60} />
        <SketchBox canvasId={id} x={632} y={188} w={224} h={76} title={c.dedicatedTitle} sub={c.dedicatedSub} tone="sage" seed={61} />
      </SketchCanvas>
    );
  }

  if (variant === 'routing') {
    const c = all.routing;
    const id = `wf-route-${locale}`;
    return (
      <SketchCanvas id={id} title={c.title} subtitle={c.subtitle} width={880} height={320}>
        <SketchBox canvasId={id} x={24} y={114} w={172} h={92} tag={c.clientTag} title={c.clientTitle} sub={c.clientSub} tone="sage" hatch seed={71} />

        <SketchZone x={254} y={24} w={300} h={272} label={c.transportsZone} tone="sage" seed={72} />
        <SketchBox canvasId={id} x={276} y={54} w={256} h={64} title={c.sshTitle} sub={c.sshSub} tone="ok" seed={73} />
        <SketchBox canvasId={id} x={276} y={134} w={256} h={64} title={c.cloudTitle} sub={c.cloudSub} tone="sage" seed={74} />
        <SketchBox canvasId={id} x={276} y={214} w={256} h={64} title={c.infraTitle} sub={c.infraSub} tone="warn" seed={75} />

        <SketchArrow x1={196} y1={138} x2={272} y2={86} bend={-10} tone="ok" seed={76} />
        <SketchArrow x1={196} y1={160} x2={272} y2={166} tone="sage" seed={77} />
        <SketchArrow x1={196} y1={182} x2={272} y2={246} bend={10} tone="warn" seed={78} />

        <SketchArrow x1={532} y1={86} x2={644} y2={112} bend={-10} tone="ok" seed={79} />
        <SketchArrow x1={532} y1={166} x2={644} y2={132} tone="sage" seed={80} />
        <SketchArrow x1={532} y1={246} x2={644} y2={148} bend={12} tone="warn" seed={81} />

        <SketchBox canvasId={id} x={648} y={68} w={206} h={92} tag={c.targetTag} title={c.targetTitle} sub={c.targetSub} tone="ok" hatch seed={82} />
        <SketchArrow x1={751} y1={160} x2={751} y2={198} tone="sage" dashed seed={83} />
        <SketchBox canvasId={id} x={648} y={202} w={206} h={68} title={c.muxTitle} sub={c.muxSub} tone="sage" seed={84} />
      </SketchCanvas>
    );
  }

  // teams
  const c = all.teams;
  const id = `wf-teams-${locale}`;
  return (
    <SketchCanvas id={id} title={c.title} subtitle={c.subtitle} width={880} height={330}>
      <SketchBox canvasId={id} x={24} y={36} w={218} h={92} tag={c.deviceTag} title={c.deviceTitle} sub={c.deviceSub} tone="sage" hatch seed={91} />
      <SketchArrow x1={242} y1={82} x2={326} y2={82} tone="sage" seed={92} />

      <SketchBox canvasId={id} x={330} y={36} w={220} h={92} tag={c.relayTag} title={c.relayTitle} sub={c.relaySub} tone="neutral" dashed seed={93} />
      <SketchArrow x1={550} y1={82} x2={634} y2={82} tone="ok" seed={94} />

      <SketchBox canvasId={id} x={638} y={36} w={218} h={92} tag={c.peerTag} title={c.peerTitle} sub={c.peerSub} tone="ok" hatch seed={95} />

      <SketchZone x={24} y={168} w={832} h={138} label={c.pairZone} tone="warn" seed={96} />

      <SketchArrow x1={440} y1={128} x2={440} y2={166} label={c.pairFlowLabel} labelDx={58} labelDy={0} tone="warn" dashed seed={97} />

      <SketchBox canvasId={id} x={48} y={206} w={218} h={74} title={c.readOnlyTitle} sub={c.readOnlySub} tone="sage" seed={98} />
      <SketchArrow x1={266} y1={243} x2={328} y2={243} tone="warn" seed={99} />
      <SketchBox canvasId={id} x={332} y={206} w={218} h={74} title={c.copilotTitle} sub={c.copilotSub} tone="warn" hatch seed={100} />
      <SketchArrow x1={550} y1={243} x2={612} y2={243} tone="danger" seed={101} />
      <SketchBox canvasId={id} x={616} y={206} w={218} h={74} title={c.revokeTitle} sub={c.revokeSub} tone="danger" hatch seed={102} />
    </SketchCanvas>
  );
}
