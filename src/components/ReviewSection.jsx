import { useState } from 'react';
import { Activity, ChevronDown, ChevronUp, Info, Microscope, Pill } from 'lucide-react';
import { caseLearning } from '../data/caseLearning.js';
import { additionalCaseLearning } from '../data/additionalCaseLearning.js';

function ReviewCard({ item, index, type, open, onToggle }) {
  return (
    <article className={'learning-review-card ' + (open ? 'review-open' : '')}>
      <button type="button" className="review-card-trigger" onClick={onToggle} aria-expanded={open}>
        <span className={'review-card-icon ' + (type === 'diagnostics' ? 'diagnostic-icon' : 'medication-icon')}>
          {type === 'diagnostics' ? <Microscope size={18}/> : <Pill size={18}/>}
        </span>
        <span className="review-card-title"><small>{String(index + 1).padStart(2,'0')} · {type === 'diagnostics' ? 'DIAGNOSTIC REVIEW' : item.group.toUpperCase()}</small><b>{item.title}</b>{type === 'medications' && <em>{item.examples}</em>}</span>
        <span className="review-expand">{open ? <ChevronUp size={17}/> : <ChevronDown size={17}/>}</span>
      </button>
      {open && (
        <div className="review-card-body">
          <div className="review-purpose"><span>{type === 'diagnostics' ? 'PURPOSE' : 'TREATMENT TARGET'}</span><p>{type === 'diagnostics' ? item.purpose : item.group}</p></div>
          {type === 'diagnostics' ? (
            <>
              <div className="review-content-label">What to look for</div>
              <ul>{item.findings.map((line,i) => <li key={i}>{line}</li>)}</ul>
              <div className="review-interpretation"><b>How to understand it</b><p>{item.interpretation}</p></div>
            </>
          ) : (
            <>
              <div className="review-content-label">Examples in the reviewed case map</div>
              <p>{item.examples}</p>
              <div className="review-interpretation"><b>Why it is used</b><p>{item.rationale}</p></div>
              <div className="review-watch"><Info size={15}/><p><b>Study / monitoring point:</b> {item.watch}</p></div>
            </>
          )}
          <div className="review-source">{item.source}</div>
        </div>
      )}
    </article>
  );
}

export default function ReviewSection({ caseId, type }) {
  const data = caseLearning[caseId]?.[type] || additionalCaseLearning[caseId]?.[type] || [];
  const [open, setOpen] = useState(0);
  const diagnostic = type === 'diagnostics';
  if (!data.length) return <div className="content-note">This review section has not been prepared for this case yet.</div>;
  return (
    <div className="case-review-workspace">
      <div className="review-intro">
        <div className={'review-intro-icon ' + (diagnostic ? 'diagnostic-icon' : 'medication-icon')}>
          {diagnostic ? <Microscope size={21}/> : <Pill size={21}/>}
        </div>
        <div><div className="eyebrow">{diagnostic ? 'ASSESSMENT & INVESTIGATION' : 'MEDICAL MANAGEMENT'}</div>
          <h3>{diagnostic ? 'Understand what each test tells you' : 'Understand the purpose of each treatment group'}</h3>
          <p>{diagnostic
            ? 'Focus on what the investigation measures, what findings may mean, and how to interpret them alongside the patient’s condition.'
            : 'Review each treatment target, examples from the case map, and the key monitoring point. These are learning notes, not patient-specific orders.'}</p>
        </div>
      </div>
      <div className="review-list">
        {data.map((item,index) => <ReviewCard key={item.title} item={item} index={index} type={type} open={open===index} onToggle={() => setOpen(open===index ? -1 : index)}/>)}
      </div>
      {!diagnostic && <div className="medication-disclaimer"><Info size={16}/><span>Medication classes and examples are for study. They are not a prescription or dosing guide. Actual selection depends on the patient, contraindications, current orders, and institutional protocol.</span></div>}
    </div>
  );
}
