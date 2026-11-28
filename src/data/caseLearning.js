export const caseLearning = {
  mi: {
    diagnostics: [
      {
        title: '12-lead electrocardiogram (ECG)',
        purpose: 'Identifies electrical changes associated with myocardial ischemia, injury, and infarction.',
        findings: [
          'Ischemia may produce T-wave inversion.',
          'Myocardial injury may produce ST-segment changes; ST elevation in contiguous leads is a key STEMI indicator.',
          'Pathologic Q waves may develop with infarction.',
          'Serial ECGs help assess the location and evolution of the event.'
        ],
        interpretation: 'Correlate ECG findings with symptoms and serial cardiac biomarkers. Do not interpret a single tracing in isolation.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, pp. 2044–2048.'
      },
      {
        title: 'Cardiac biomarkers',
        purpose: 'Detect myocardial cell injury through proteins released into the circulation.',
        findings: [
          'Cardiac troponin I and T are the preferred markers in the reviewed map.',
          'CK-MB can also support evaluation of acute myocardial injury.',
          'Serial results are interpreted with the clinical picture and ECG.'
        ],
        interpretation: 'A biomarker result supports the assessment of myocardial injury; trend and timing matter.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, pp. 2048–2049.'
      },
      {
        title: 'Coronary angiography',
        purpose: 'Visualizes coronary anatomy and helps identify the culprit obstruction.',
        findings: [
          'Shows the location and extent of coronary narrowing or obstruction.',
          'Guides decisions about revascularization, including percutaneous coronary intervention (PCI).'
        ],
        interpretation: 'The angiographic findings are considered with the presentation, timing, and suitability for revascularization.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, medical management and PCI discussion.'
      },
      {
        title: 'Echocardiogram',
        purpose: 'Assesses ventricular function and regional wall motion.',
        findings: [
          'Evaluates ejection fraction (EF).',
          'May show regional hypokinesis or akinesis.',
          'Helps characterize the functional effect of the infarction.'
        ],
        interpretation: 'Relate wall-motion changes to the affected myocardial territory and possible complications.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 21 echocardiography discussion; Ch. 23.'
      }
    ],
    medications: [
      {
        title: 'Antiplatelet therapy',
        group: 'Limits platelet activation and aggregation',
        examples: 'Aspirin + a P2Y₁₂ inhibitor such as clopidogrel, ticagrelor, or prasugrel. GP IIb/IIIa inhibitors may be used in selected cases.',
        rationale: 'Targets the platelet component of thrombus formation after plaque disruption.',
        watch: 'Monitor for bleeding and follow the prescribed antiplatelet plan. The specific agent depends on the clinical strategy.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, initial and continuing medical management.'
      },
      {
        title: 'Anticoagulation',
        group: 'Limits further coagulation and thrombus propagation',
        examples: 'Unfractionated heparin or low-molecular-weight heparin (LMWH), such as enoxaparin.',
        rationale: 'Works on the coagulation process and is used with platelet-inhibiting agents in selected ACS/MI management.',
        watch: 'Assess bleeding risk and relevant laboratory/clinical monitoring according to the specific anticoagulant and protocol.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, medical management.'
      },
      {
        title: 'Reperfusion',
        group: 'Restores blood flow to ischemic myocardium',
        examples: 'Primary PCI when available; fibrinolysis may be considered when PCI is unavailable or delayed. Examples in the reviewed map include alteplase and tenecteplase.',
        rationale: 'Reopening the occluded coronary artery aims to restore oxygen delivery and limit ongoing myocardial injury.',
        watch: 'Selection depends on timing, availability, contraindications, and the patient’s clinical situation.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, emergent PCI and thrombolytic therapy.'
      },
      {
        title: 'Anti-ischemic therapy',
        group: 'Reduces myocardial workload and oxygen demand',
        examples: 'Nitroglycerin; metoprolol when appropriate; morphine for selected severe pain.',
        rationale: 'Nitroglycerin reduces preload and oxygen demand. A beta-blocker can reduce heart rate and contractility when appropriate. Morphine may reduce severe pain and anxiety but is used cautiously.',
        watch: 'Monitor blood pressure, heart rate, respiratory status, and contraindications. Brunner notes careful monitoring for hypotension and reduced respiratory rate with morphine.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, initial medical management.'
      },
      {
        title: 'Rhythm management',
        group: 'Treats clinically significant dysrhythmias',
        examples: 'Beta-blocker when appropriate; antiarrhythmic therapy for significant rhythm disturbances.',
        rationale: 'Treatment is selected according to the rhythm and hemodynamic condition, with the goal of maintaining effective cardiac output.',
        watch: 'Do not treat all arrhythmias identically; follow the specific rhythm and current clinical protocol.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23, medical management and complications.'
      },
      {
        title: 'Support for cardiogenic shock',
        group: 'Supports contractility and/or vascular tone',
        examples: 'Dobutamine; dopamine or norepinephrine as vasoactive support when indicated.',
        rationale: 'Inotropic or vasoactive support may be used in selected patients with severe pump failure and hypotension.',
        watch: 'Choice and titration require close hemodynamic monitoring and a patient-specific critical-care plan.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 11, cardiogenic shock management.'
      },
      {
        title: 'Pulmonary edema management',
        group: 'Reduces congestion and supports oxygenation',
        examples: 'Furosemide when fluid overloaded; nitroglycerin if blood pressure permits; oxygen or ventilatory support when hypoxemic.',
        rationale: 'Management addresses congestion and impaired oxygenation while the underlying left ventricular dysfunction is treated.',
        watch: 'Assess blood pressure, volume status, renal function, oxygenation, and response to treatment.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 25, acute heart-failure and pulmonary-edema management.'
      },
      {
        title: 'Post-MI / remodeling and secondary prevention',
        group: 'Supports ventricular function and reduces future atherosclerotic risk',
        examples: 'An ACE inhibitor such as captopril or enalapril when appropriate; statin therapy.',
        rationale: 'ACE inhibitors may limit adverse remodeling in appropriate patients; statins reduce recurrent atherosclerotic events.',
        watch: 'Use depends on hemodynamics, renal function, potassium, contraindications, and the prescribed long-term plan.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 23 and Ch. 25.'
      }
    ],
    ncpDiagnoses: [
      { label: 'Acute Pain', link: 'Myocardial ischemia / clinical manifestations', note: 'Support with the actual pain history, characteristics, associated symptoms, and patient report.' },
      { label: 'Decreased Cardiac Output', link: 'Reduced contractility → reduced stroke volume → reduced cardiac output', note: 'Support with case-specific hemodynamic and perfusion findings.' },
      { label: 'Impaired Gas Exchange', link: 'Left ventricular failure → pulmonary edema → hypoxemia', note: 'Support with actual respiratory findings and oxygenation results.' },
      { label: 'Risk for Shock', link: 'Reduced output and perfusion / cardiogenic shock pathway', note: 'Use a risk diagnosis only when the case supports risk rather than an already established shock state.' }
    ]
  },
  copd: {
    diagnostics: [
      {
        title: 'Spirometry',
        purpose: 'Demonstrates persistent airflow obstruction and supports baseline COPD diagnosis.',
        findings: [
          'The reviewed map uses a post-bronchodilator FEV₁/FVC ratio below 0.70 as the obstruction threshold.',
          'A reduced FEV₁ reflects airflow obstruction.',
          'Interpret the result with the patient’s symptoms and clinical assessment.'
        ],
        interpretation: 'Spirometry is used for baseline diagnosis and characterization of airflow limitation; it does not by itself describe the severity of an acute exacerbation.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, COPD assessment and diagnostic evaluation.'
      },
      {
        title: 'Pulse oximetry',
        purpose: 'Tracks peripheral oxygen saturation (SpO₂) and oxygenation trends.',
        findings: [
          'Useful for monitoring oxygenation and response to oxygen therapy.',
          'Does not measure PaCO₂ or directly assess acid–base status.'
        ],
        interpretation: 'When carbon dioxide retention or acidosis is a concern, pulse oximetry alone is insufficient; correlate with the clinical condition and ABG findings.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, oxygen therapy, pp. 1735–1736.'
      },
      {
        title: 'Arterial blood gas (ABG)',
        purpose: 'Assesses arterial oxygen, carbon dioxide, and acid–base status.',
        findings: [
          'PaO₂ helps assess hypoxemia.',
          'PaCO₂ helps assess carbon dioxide retention / hypercapnia.',
          'pH helps identify acid–base disturbance, including respiratory acidosis.'
        ],
        interpretation: 'ABGs are particularly useful when the patient has worsening hypoxemia, suspected hypercapnia, reduced alertness, or a severe exacerbation.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, oxygen therapy and exacerbation assessment, pp. 1735–1736 and 1742–1743.'
      },
      {
        title: 'Chest X-ray',
        purpose: 'Helps evaluate other or additional causes of acute respiratory worsening.',
        findings: [
          'May help exclude pneumonia or other causes of an acute change.',
          'Must be interpreted with the patient’s symptoms, examination, and other tests.'
        ],
        interpretation: 'A chest X-ray does not replace spirometry for baseline COPD diagnosis.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, COPD assessment and diagnostic evaluation.'
      },
      {
        title: 'Exacerbation features and severity assessment',
        purpose: 'Identifies whether respiratory symptoms have worsened beyond the patient’s usual day-to-day variation.',
        findings: [
          'Cardinal changes in the reviewed map: increased dyspnea, increased sputum volume, and sputum purulence.',
          'Concerning features include persistent hypoxemia, confusion or lethargy, respiratory muscle fatigue, cyanosis, paradoxical chest movement, and edema.'
        ],
        interpretation: 'Assess the full clinical picture. Severe dyspnea, worsening oxygenation, fatigue, or altered alertness can indicate a need for hospital-level or critical-care evaluation.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, management of exacerbations, pp. 1742–1743.'
      }
    ],
    medications: [
      {
        title: 'Acute bronchodilation',
        group: 'First-line medication optimization during an exacerbation',
        examples: 'Short-acting beta₂ agonists (SABA): albuterol or levalbuterol. Short-acting muscarinic antagonist (SAMA): ipratropium. A SABA and SAMA may be combined.',
        rationale: 'Bronchodilation reduces reversible bronchoconstriction and can improve airflow during acute symptom worsening.',
        watch: 'Assess response, inhaler/nebulizer technique, heart rate, tremor, and other adverse effects according to the ordered medication.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, management of exacerbations, pp. 1742–1743.'
      },
      {
        title: 'Systemic corticosteroids',
        group: 'Reduces exacerbation-related airway inflammation',
        examples: 'Oral or intravenous corticosteroids may be used during an exacerbation, including in hospital.',
        rationale: 'Systemic corticosteroids help reduce the inflammatory component of acute worsening.',
        watch: 'The exact agent, route, and duration depend on the patient and prescribed plan. Long-term oral corticosteroid therapy is not recommended for routine COPD management in the textbook discussion because of adverse effects.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, corticosteroids and management of exacerbations, pp. 1740–1743.'
      },
      {
        title: 'Antibiotics (when indicated)',
        group: 'Treats a suspected bacterial component',
        examples: 'Antibiotic therapy may be considered when the clinical features support bacterial infection. The reviewed map highlights all three cardinal features: increased dyspnea, increased sputum volume, and purulent sputum.',
        rationale: 'Antibiotics target a bacterial trigger; they do not treat the chronic airway narrowing itself.',
        watch: 'Do not assume every exacerbation is bacterial. The decision depends on the presentation and the prescribed clinical plan.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, management of exacerbations, pp. 1742–1743.'
      },
      {
        title: 'Oxygen therapy',
        group: 'Corrects hypoxemia when indicated',
        examples: 'Supplemental oxygen, titrated to the prescribed target and clinical response.',
        rationale: 'Oxygen increases the oxygen available for gas exchange when the patient is hypoxemic.',
        watch: 'Monitor respiratory status, SpO₂, and ABGs when indicated. Excess oxygen can worsen CO₂ retention and acidosis in some patients; follow the prescribed target and institutional protocol.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, oxygen therapy, pp. 1735–1736.'
      },
      {
        title: 'Ventilatory support',
        group: 'Supports ventilation in severe exacerbations',
        examples: 'Noninvasive positive-pressure ventilation or invasive mechanical ventilation when indicated.',
        rationale: 'Assisted ventilation may be required when severe respiratory distress, gas-exchange impairment, or respiratory muscle fatigue prevents adequate ventilation.',
        watch: 'Requires close assessment of respiratory effort, mental status, oxygenation, ventilation, and response to treatment.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, management of severe exacerbations, pp. 1742–1743.'
      },
      {
        title: 'Maintenance bronchodilators',
        group: 'Long-term symptom control',
        examples: 'Long-acting beta₂ agonists (LABA): formoterol or salmeterol. Long-acting muscarinic antagonists (LAMA): tiotropium or umeclidinium.',
        rationale: 'Long-acting bronchodilators are used for ongoing symptom control and may be combined to optimize bronchodilation.',
        watch: 'Distinguish maintenance therapy from short-acting medication used for acute symptom relief.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, pharmacologic therapy, pp. 1736–1741.'
      },
      {
        title: 'ICS + LABA combinations',
        group: 'Selected patients with repeated exacerbations',
        examples: 'Examples in the reviewed map include budesonide/formoterol and fluticasone/salmeterol.',
        rationale: 'An inhaled corticosteroid may be combined with a long-acting beta₂ agonist in selected patients to address airway inflammation and bronchodilation.',
        watch: 'Use depends on the patient’s disease pattern and prescribed plan; inhaled corticosteroids are not automatically needed by every patient with COPD.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, corticosteroids and pharmacologic therapy, pp. 1740–1742.'
      },
      {
        title: 'Roflumilast (prevention)',
        group: 'Selected severe COPD with chronic bronchitis and exacerbation history',
        examples: 'Roflumilast, a selective phosphodiesterase-4 (PDE-4) inhibitor.',
        rationale: 'The textbook describes roflumilast as an option to reduce exacerbation risk in patients with severe COPD associated with chronic bronchitis and a history of exacerbations.',
        watch: 'This is a preventive add-on in selected patients, not a rescue bronchodilator for immediate symptom relief.',
        source: 'Brunner & Suddarth, 15th ed., Ch. 20, management of exacerbations, p. 1742.'
      }
    ],
    ncpDiagnoses: [
      { label: 'Impaired Gas Exchange', link: 'V/Q mismatch → hypoxemia / hypercapnia / respiratory acidosis', note: 'Support with actual oxygenation, ABG, and respiratory assessment findings.' },
      { label: 'Ineffective Airway Clearance', link: 'Goblet-cell / gland changes → mucus hypersecretion → impaired ciliary clearance → retained secretions', note: 'Support with actual cough effectiveness, sputum amount/character, and secretion-retention cues.' },
      { label: 'Ineffective Breathing Pattern', link: 'Incomplete expiration → air trapping → hyperinflation → increased work of breathing', note: 'Support with actual respiratory rate, rhythm, depth, prolonged expiration, and accessory muscle use.' }
    ]
  }
};
