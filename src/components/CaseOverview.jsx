import { Activity, AlertTriangle, ArrowRight, CheckCircle2, HeartPulse, ShieldCheck } from 'lucide-react';
import { caseOverview } from '../data/caseOverview.js';

function BulletCard({ title, items, tone = '' }) {
  return (
    <section className={'case-overview-card ' + tone}>
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

export default function CaseOverview({ caseId }) {
  const data = caseOverview[caseId];
  if (!data) return null;
  return (
    <div className="case-overview-full">
      <p className="case-overview-summary">{data.summary}</p>

      <section className="overview-block">
        <div className="overview-block-heading">
          <ShieldCheck size={16}/>
          <div><span>01 · RISK PROFILE</span><h3>What increases the risk?</h3></div>
        </div>
        <div className="case-overview-two-col">
          {data.riskGroups.map((group) => <BulletCard key={group.title} title={group.title} items={group.items}/>)}
        </div>
      </section>

      <section className="overview-block">
        <div className="overview-block-heading">
          <Activity size={16}/>
          <div><span>02 · DISEASE PROGRESSION</span><h3>How the condition develops</h3></div>
        </div>
        <ol className="overview-pathway">
          {data.pathway.map((step, index) => (
            <li key={step}>
              <span className="overview-pathway-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{step}</span>
              {index < data.pathway.length - 1 && <ArrowRight className="overview-pathway-arrow" size={15}/>}
            </li>
          ))}
        </ol>
      </section>

      <section className="overview-block">
        <div className="overview-block-heading">
          <HeartPulse size={16}/>
          <div><span>03 · CLINICAL PICTURE</span><h3>Expected clinical effects</h3></div>
        </div>
        <div className="case-overview-two-col">
          {data.manifestations.map((group) => <BulletCard key={group.title} title={group.title} items={group.items}/>)}
        </div>
      </section>

      <section className="overview-block">
        <div className="overview-block-heading">
          <AlertTriangle size={16}/>
          <div><span>04 · COMPLICATIONS</span><h3>What can happen if the process worsens?</h3></div>
        </div>
        <div className="overview-complications">
          {data.complications.map((item) => <div className="overview-complication" key={item}><span><AlertTriangle size={14}/></span><p>{item}</p></div>)}
        </div>
      </section>

      <aside className="overview-clinical-pearl">
        <CheckCircle2 size={17}/>
        <div><span>KEY POINT</span><p>{data.clinicalPearl}</p></div>
      </aside>
    </div>
  );
}
