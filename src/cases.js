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
    status: 'Interactive map available',
    accent: 'coral',
    icon: 'heart-pulse',
    figmaUrl: 'https://www.figma.com/board/srawY9PvgZjNt6gNdkb15e',
    sections: {
      overview: 'This case focuses on the development of myocardial ischemia and necrosis after reduced coronary perfusion, then traces the major electrical, pump-failure, thromboembolic, and mechanical complications.',
      pathophysiology: 'Follow the main coronary pathway, then use the focused views to explore electrical effects, pump failure and shock, LV failure and pulmonary edema, thromboembolism, mechanical complications, and clinical links. Select a node to see the mechanism and what it leads to.',
      diagnostics: 'Review the role of the 12-lead ECG, cardiac biomarkers, coronary angiography, and echocardiography. Connect each investigation to the evolving myocardial injury without assuming patient-specific results.',
      medications: 'Study treatment by target: antiplatelets, anticoagulation, reperfusion, anti-ischemic therapy, rhythm management, shock support, pulmonary edema management, and post-MI remodeling / secondary prevention. These are study notes, not patient-specific orders.',
      ncp: 'Use the editable seven-column template to build a patient-specific plan. Support the diagnosis with actual assessment cues, set measurable short- and long-term goals, align each intervention with its rationale, and evaluate the actual response.',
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
    status: 'Interactive map available',
    accent: 'teal',
    icon: 'wind',
    figmaUrl: 'https://www.figma.com/board/OKsw2t5ZQoBP8JE1VpNwg8',
    sections: {
      overview: 'This case brings together the chronic airway and parenchymal changes of COPD, then follows how infection or environmental irritants can trigger an acute worsening of respiratory symptoms.',
      pathophysiology: 'Compare the chronic bronchitis and emphysema branches, then follow their convergence at expiratory airflow limitation. Explore the separate secretion-retention and air-trapping branches through V/Q mismatch, hypoxemia, hypercapnia, and respiratory acidosis.',
      diagnostics: 'Review spirometry, pulse oximetry, ABGs, chest X-ray, cardinal exacerbation changes, and severe warning features. No patient-specific SpO2, ABG, spirometry, or imaging results are assumed.',
      medications: 'Separate acute bronchodilation, systemic corticosteroids, antibiotics when indicated, oxygen, ventilatory support, maintenance LABA / LAMA therapy, selected ICS + LABA combinations, and roflumilast prevention. These are study notes, not patient-specific orders.',
      ncp: 'Use the editable seven-column plan with the three provisional COPD diagnosis links from the reviewed map: Impaired Gas Exchange, Ineffective Airway Clearance, and Ineffective Breathing Pattern. Final selection and prioritization must be supported by actual patient assessment findings.',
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
