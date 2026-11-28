import { useRef, useState } from 'react';
import { ClipboardList, Info, Plus, Printer, RotateCcw, ShieldAlert, Trash2 } from 'lucide-react';
import { caseLearning } from '../data/caseLearning.js';

const interventionGroups = [
  { id: 'independent', title: 'Independent', hint: 'Nursing actions initiated within the nurse’s scope.' },
  { id: 'dependent', title: 'Dependent', hint: 'Actions carried out with an appropriate order or prescription.' },
  { id: 'collaborative', title: 'Collaborative', hint: 'Actions coordinated with other members of the healthcare team.' }
];

const createInitialState = () => ({
  subjective: '',
  objective: '',
  diagnosis: '',
  scientific: '',
  shortGoal: '',
  longGoal: '',
  independent: [{ id: 'i1', action: '', rationale: '' }],
  dependent: [{ id: 'd1', action: '', rationale: '' }],
  collaborative: [{ id: 'c1', action: '', rationale: '' }],
  shortEvaluation: '',
  longEvaluation: ''
});

function ColumnHeading({ number, title, helper }) {
  return <div className="ncp-column-heading"><b>{number}</b><strong>{title}</strong><small>{helper}</small></div>;
}

function NcpField({ label, value, onChange, placeholder, rows = 4 }) {
  return <label className="ncp-field"><span>{label}</span><textarea rows={rows} value={value} onChange={(event)=>onChange(event.target.value)} placeholder={placeholder}/></label>;
}

export default function NCPBuilder({ caseId }) {
  const [draft, setDraft] = useState(createInitialState);
  const counter = useRef(10);
  const suggestions = caseLearning[caseId]?.ncpDiagnoses || [];

  const setField = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const setIntervention = (group, id, field, value) => setDraft((current) => ({
    ...current,
    [group]: current[group].map((row) => row.id === id ? { ...row, [field]: value } : row)
  }));
  const addIntervention = (group) => setDraft((current) => ({
    ...current,
    [group]: [...current[group], { id: group[0] + counter.current++, action: '', rationale: '' }]
  }));
  const removeIntervention = (group, id) => setDraft((current) => ({
    ...current,
    [group]: current[group].filter((row) => row.id !== id)
  }));
  const resetDraft = () => {
    if (window.confirm('Clear this NCP draft? This cannot be undone.')) setDraft(createInitialState());
  };

  const allRows = interventionGroups.flatMap((group) =>
    draft[group.id].map((row, index) => ({ ...row, group: group.title, index }))
  );

  return (
    <div className="ncp-builder">
      <div className="ncp-builder-intro">
        <div className="ncp-builder-icon"><ClipboardList size={21}/></div>
        <div className="ncp-builder-intro-copy">
          <div className="eyebrow">SEVEN-COLUMN NURSING CARE PLAN</div>
          <h3>Build a patient-specific care plan</h3>
          <p>Use the actual case cues to formulate the diagnosis, explain the disease process, set measurable goals, plan interventions, and evaluate the outcomes.</p>
        </div>
      </div>
      <div className="ncp-safety-note"><ShieldAlert size={17}/><span>Do not enter names, birth dates, hospital numbers, or other identifiable patient information. This draft stays in the current browser session and is not saved to an account or database; refreshing the page clears it.</span></div>
      {suggestions.length > 0 && (
        <section className="ncp-suggestions">
          <div><span className="eyebrow">DIAGNOSIS LINKS FROM THE REVIEWED MAP</span><p>Choose a starting point, then verify it against the actual patient assessment and your required nursing-diagnosis terminology.</p></div>
          <div className="ncp-suggestion-chips">
            {suggestions.map((suggestion) => (
              <button key={suggestion.label} type="button" className={draft.diagnosis === suggestion.label ? 'selected' : ''} onClick={() => setField('diagnosis', suggestion.label)}>{suggestion.label}</button>
            ))}
          </div>
          <div className="ncp-suggestion-note">{suggestions.find((item) => item.label === draft.diagnosis)?.note || 'The priority order is not preselected. Base the diagnosis and priority on the patient’s actual findings.'}</div>
        </section>
      )}
      <div className="ncp-actions"><span>Draft only · No patient details are pre-filled</span><div><button type="button" className="secondary-action" onClick={resetDraft}><RotateCcw size={14}/>Clear draft</button><button type="button" className="primary-button" onClick={() => window.print()}><Printer size={14}/>Print / Save as PDF</button></div></div>
      <div className="ncp-table-scroll">
        <div className="ncp-seven-columns">
          <section className="ncp-column">
            <ColumnHeading number="01" title="Assessment" helper="Collect subjective and objective data."/>
            <div className="ncp-column-content">
              <NcpField label="Subjective cues" value={draft.subjective} onChange={(v)=>setField('subjective',v)} placeholder="Patient’s own words, reported symptoms, concerns..." rows={7}/>
              <NcpField label="Objective cues" value={draft.objective} onChange={(v)=>setField('objective',v)} placeholder="Observed signs, vital signs, examination findings, diagnostics..." rows={7}/>
            </div>
          </section>
          <section className="ncp-column">
            <ColumnHeading number="02" title="Nursing Diagnosis" helper="State the problem and supporting evidence."/>
            <div className="ncp-column-content">
              <NcpField label="Nursing diagnosis statement" value={draft.diagnosis} onChange={(v)=>setField('diagnosis',v)} placeholder="Problem / diagnosis, related to..., as evidenced by... (when applicable)" rows={9}/>
              <div className="ncp-micro-help">Use the appropriate actual or risk diagnosis format required by your course.</div>
            </div>
          </section>
          <section className="ncp-column">
            <ColumnHeading number="03" title="Scientific Explanation" helper="Explain why the problem develops."/>
            <div className="ncp-column-content">
              <NcpField label="Pathophysiologic explanation" value={draft.scientific} onChange={(v)=>setField('scientific',v)} placeholder="Connect the patient’s disease process to the assessment cues and nursing diagnosis..." rows={12}/>
            </div>
          </section>
          <section className="ncp-column">
            <ColumnHeading number="04" title="Planning" helper="Write realistic, measurable outcomes."/>
            <div className="ncp-column-content">
              <NcpField label="Short-term goal" value={draft.shortGoal} onChange={(v)=>setField('shortGoal',v)} placeholder="Within [time], the patient will..." rows={7}/>
              <NcpField label="Long-term goal" value={draft.longGoal} onChange={(v)=>setField('longGoal',v)} placeholder="By [time / discharge], the patient will..." rows={7}/>
            </div>
          </section>
          <section className="ncp-column">
            <ColumnHeading number="05" title="Intervention" helper="Separate actions by responsibility."/>
            <div className="ncp-column-content ncp-intervention-column">
              {interventionGroups.map((group) => (
                <div className="ncp-intervention-group" key={group.id}>
                  <div className="ncp-intervention-group-head"><b>{group.title}</b><small>{group.hint}</small></div>
                  {draft[group.id].map((row, index) => (
                    <div className="ncp-intervention-row" key={row.id}>
                      <span className="ncp-row-number">{index + 1}</span>
                      <textarea aria-label={group.title + ' intervention ' + (index + 1)} rows={3} value={row.action} onChange={(event)=>setIntervention(group.id,row.id,'action',event.target.value)} placeholder="Describe the nursing action..."/>
                      <button type="button" onClick={()=>removeIntervention(group.id,row.id)} aria-label="Remove intervention"><Trash2 size={13}/></button>
                    </div>
                  ))}
                  <button type="button" className="add-intervention" onClick={()=>addIntervention(group.id)}><Plus size={13}/>Add {group.title.toLowerCase()} action</button>
                </div>
              ))}
            </div>
          </section>
          <section className="ncp-column">
            <ColumnHeading number="06" title="Rationale" helper="Explain the reason for each action."/>
            <div className="ncp-column-content ncp-rationale-column">
              {interventionGroups.map((group) => (
                <div className="ncp-rationale-group" key={group.id}>
                  <div className="ncp-rationale-group-head">{group.title}</div>
                  {draft[group.id].map((row,index) => (
                    <label className="ncp-rationale-row" key={row.id}>
                      <span>Rationale {index + 1}</span>
                      <textarea aria-label={group.title + ' rationale ' + (index + 1)} rows={3} value={row.rationale} onChange={(event)=>setIntervention(group.id,row.id,'rationale',event.target.value)} placeholder="Why is this action appropriate?"/>
                    </label>
                  ))}
                </div>
              ))}
              {!allRows.length && <p className="ncp-empty">Add an intervention to provide its matching rationale.</p>}
            </div>
          </section>
          <section className="ncp-column">
            <ColumnHeading number="07" title="Evaluation" helper="Compare actual results with expected goals."/>
            <div className="ncp-column-content">
              <NcpField label="Short-term evaluation" value={draft.shortEvaluation} onChange={(v)=>setField('shortEvaluation',v)} placeholder="Met / Partially met / Not met — state the observed evidence..." rows={8}/>
              <NcpField label="Long-term evaluation" value={draft.longEvaluation} onChange={(v)=>setField('longEvaluation',v)} placeholder="Met / Partially met / Not met — state the observed evidence..." rows={8}/>
            </div>
          </section>
        </div>
      </div>
      <div className="ncp-bottom-note"><Info size={15}/><span>Keep each intervention and its rationale aligned by order. Evaluation must describe the patient’s actual response; do not mark goals as met unless the evidence supports it.</span></div>
    </div>
  );
}
