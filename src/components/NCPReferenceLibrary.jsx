import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ClipboardList, Info } from 'lucide-react';
import { nursingCarePlans } from '../data/nursingCarePlans.js';
import { additionalNursingCarePlans } from '../data/additionalNursingCarePlans.js';

const groupLabels = [
  ['independent', 'Independent'],
  ['dependent', 'Dependent'],
  ['collaborative', 'Collaborative']
];

function BulletList({ items }) {
  return <ul className="ncp-reference-bullets">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}

function Column({ number, title, children, className = '' }) {
  return (
    <section className={'ncp-reference-column ' + className}>
      <div className="ncp-reference-column-head"><b>{number}</b><strong>{title}</strong></div>
      <div className="ncp-reference-column-body">{children}</div>
    </section>
  );
}

function InterventionGroups({ plan, mode }) {
  return (
    <div className="ncp-reference-groups">
      {groupLabels.map(([id, label]) => {
        const entries = plan.interventions[id] || [];
        if (!entries.length) return null;
        return (
          <section className="ncp-reference-group" key={id}>
            <h5>{label}</h5>
            <ol>
              {entries.map((entry, index) => (
                <li key={index}>
                  {mode === 'action' ? entry.action : entry.rationale}
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

function CarePlanCard({ plan, expanded, onToggle }) {
  return (
    <article className={'ncp-reference-card ' + (expanded ? 'expanded' : '')}>
      <button className="ncp-reference-trigger" type="button" onClick={onToggle} aria-expanded={expanded}>
        <span className="ncp-reference-trigger-icon"><ClipboardList size={18}/></span>
        <span className="ncp-reference-trigger-copy">
          <small>{plan.priority}</small>
          <strong>{plan.title}</strong>
          <span>{plan.subtitle}</span>
        </span>
        <span className="ncp-reference-chevron">{expanded ? <ChevronUp size={18}/> : <ChevronDown size={18}/>}</span>
      </button>
      {expanded && (
        <div className="ncp-reference-body">
          <div className="ncp-reference-plan-intro">
            <span>GENERAL CARE PLAN</span>
            <p>{plan.diagnosis}</p>
          </div>
          <div className="ncp-reference-seven-scroll">
            <div className="ncp-reference-seven-grid">
              <Column number="01" title="Assessment">
                <div className="ncp-reference-subhead">Subjective cues</div>
                <BulletList items={plan.assessment.subjective}/>
                <div className="ncp-reference-subhead">Objective cues</div>
                <BulletList items={plan.assessment.objective}/>
              </Column>
              <Column number="02" title="Nursing Diagnosis">
                <div className="ncp-reference-diagnosis">{plan.diagnosis}</div>
              </Column>
              <Column number="03" title="Scientific Explanation">
                <p>{plan.scientific}</p>
              </Column>
              <Column number="04" title="Planning">
                <div className="ncp-reference-subhead">Goal</div>
                <p>{plan.planning.goal}</p>
                <div className="ncp-reference-subhead">Expected outcomes</div>
                <BulletList items={plan.planning.outcomes}/>
              </Column>
              <Column number="05" title="Intervention" className="ncp-action-column">
                <InterventionGroups plan={plan} mode="action"/>
              </Column>
              <Column number="06" title="Rationale" className="ncp-rationale-column">
                <InterventionGroups plan={plan} mode="rationale"/>
              </Column>
              <Column number="07" title="Evaluation">
                <div className="ncp-reference-subhead">Evaluate for</div>
                <BulletList items={plan.evaluation}/>
              </Column>
            </div>
          </div>
          <div className="ncp-reference-source"><BookOpen size={14}/><span>{plan.source}</span></div>
        </div>
      )}
    </article>
  );
}

export default function NCPReferenceLibrary({ caseId }) {
  const plans = [...(nursingCarePlans[caseId] || []), ...(additionalNursingCarePlans[caseId] || [])];
  const [expandedId, setExpandedId] = useState(plans[0]?.id || null);

  useEffect(() => {
    setExpandedId(plans[0]?.id || null);
  }, [caseId]);

  const visiblePlans = useMemo(() => plans, [caseId]);
  if (!visiblePlans.length) {
    return <div className="content-note"><Info size={18}/><span>General care plans for this case have not been added yet.</span></div>;
  }

  return (
    <div className="ncp-reference-library">
      <div className="ncp-reference-intro">
        <div className="ncp-reference-intro-icon"><ClipboardList size={21}/></div>
        <div>
          <div className="eyebrow">GENERAL NURSING CARE PLAN REFERENCE</div>
          <h3>Common nursing problems and what to do</h3>
          <p>These are structured study references connected to the case map. Review the assessment cues, rationale, interventions, and expected outcomes together.</p>
        </div>
      </div>
      <div className="ncp-reference-note"><Info size={15}/><span>Use these as general guides. The final nursing diagnosis, priorities, interventions, goals, and evaluation must be individualized to the actual patient and current orders.</span></div>
      <div className="ncp-reference-list">
        {visiblePlans.map((plan) => (
          <CarePlanCard
            key={plan.id}
            plan={plan}
            expanded={expandedId === plan.id}
            onToggle={() => setExpandedId(expandedId === plan.id ? null : plan.id)}
          />
        ))}
      </div>
      <div className="ncp-reference-footnote">
        <BookOpen size={14}/>
        <span>Plans use the seven-column format: Assessment, Nursing Diagnosis, Scientific Explanation, Planning, Intervention, Rationale, and Evaluation. Priorities marked “case-map priority” follow the supplied map; suggested priorities are a study framework and must be adjusted to the actual patient.</span>
      </div>
    </div>
  );
}
