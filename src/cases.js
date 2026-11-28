export const cases = [
  {
    id: 'mi',
    number: '01',
    title: 'Myocardial Infarction',
    shortTitle: 'MI',
    category: 'Cardiovascular',
    subtitle: 'Acute coronary syndrome',
    description: 'A focused review of coronary obstruction, myocardial ischemia, cellular injury, and the major complications that follow an infarction.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapters 11, 23, 24 and 25',
    status: 'Diagram in review',
    accent: 'coral',
    icon: 'heart-pulse',
    figmaUrl: 'https://www.figma.com/board/srawY9PvgZjNt6gNdkb15e',
    sections: {
      overview: 'This case focuses on the development of myocardial ischemia and necrosis after reduced coronary perfusion, then traces the major electrical, pump-failure, thromboembolic, and mechanical complications.',
      pathophysiology: 'The approved FigJam concept map is the source layout for the future interactive diagram. The website version will be built from its nodes and connections after the master diagram is finalized.',
      diagnostics: 'Diagnostic content will be added from the assigned case and Brunner & Suddarth. No patient-specific ECG, biomarker, or imaging results are assumed in this foundation.',
      medications: 'Medication content will be organized by therapeutic target and clinical purpose. No individual medication orders or dosing instructions are included in this foundation.',
      ncp: 'The NCP workspace will follow the supplied seven-column format: Assessment, Nursing Diagnosis, Scientific Explanation, Planning, Intervention, Rationale, and Evaluation. Patient-specific data must be added before an NCP is completed.'
    }
  },
  {
    id: 'copd',
    number: '02',
    title: 'COPD Exacerbation',
    shortTitle: 'COPD',
    category: 'Respiratory',
    subtitle: 'Acute worsening of chronic airflow limitation',
    description: 'A review of chronic bronchitis and emphysema pathways, acute exacerbation triggers, airflow obstruction, gas-exchange impairment, and respiratory complications.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapter 20',
    status: 'Diagram in review',
    accent: 'teal',
    icon: 'wind',
    figmaUrl: 'https://www.figma.com/board/OKsw2t5ZQoBP8JE1VpNwg8',
    sections: {
      overview: 'This case brings together the chronic airway and parenchymal changes of COPD, then follows how infection or environmental irritants can trigger an acute worsening of respiratory symptoms.',
      pathophysiology: 'The approved FigJam concept map is the source layout for the future interactive diagram. The website version will be built from its nodes and connections after the master diagram is finalized.',
      diagnostics: 'Diagnostic content will include the purpose and interpretation of relevant tests. Patient-specific SpO₂, ABG, spirometry, or imaging results will not be invented.',
      medications: 'Medication content will be organized by treatment target, separating acute exacerbation therapy from maintenance and prevention options. No individual medication orders or dosing instructions are included.',
      ncp: 'The NCP workspace will include the three provisional priorities identified for review: Impaired Gas Exchange, Ineffective Airway Clearance, and Ineffective Breathing Pattern. Final ranking must be based on the actual patient assessment and the supplied NCP format.'
    }
  }
];

export const plannedCases = [
  { number: '03', title: 'Congestive Heart Failure', category: 'Cardiovascular' },
  { number: '04', title: 'Diabetic Ketoacidosis', category: 'Endocrine' },
  { number: '05', title: 'Hyperglycemic Hyperosmolar Syndrome', category: 'Endocrine' },
  { number: '06', title: 'Chronic Renal Failure / Acute-on-Chronic Renal Failure', category: 'Renal' },
  { number: '07', title: 'Severe TBI with Multi-Organ Failure / ARDS', category: 'Neurological / Respiratory' },
  { number: '08', title: 'GI Bleeding / Peptic Ulcer Disease', category: 'Gastrointestinal' },
  { number: '09', title: 'Liver Failure / Cirrhosis', category: 'Gastrointestinal' },
  { number: '10', title: 'CVA / Acute Ischemic Stroke', category: 'Neurological' },
  { number: '11', title: 'Shock', category: 'Cardiovascular' },
  { number: '12', title: 'Acute Respiratory Failure / ARDS', category: 'Respiratory' },
  { number: '13', title: 'Hyperthyroidism / Hypothyroidism', category: 'Endocrine' }
];
