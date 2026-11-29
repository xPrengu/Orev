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
      ncp: 'Review general nursing care plans for acute ischemic pain, cardiac function risk, tissue perfusion, and anxiety. Adapt each plan to the patient assessment and current care orders.',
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
      ncp: 'Review general nursing care plans for impaired gas exchange, impaired airway clearance, regimen management, and activity intolerance. Adapt each plan to the patient assessment and current care orders.',
    }
  },

  {
    id: 'chf',
    number: '03',
    title: 'Congestive Heart Failure',
    shortTitle: 'CHF',
    category: 'Cardiovascular',
    subtitle: 'Ventricular dysfunction with congestion and reduced perfusion',
    description: 'Trace systolic and diastolic dysfunction, compensatory neurohormonal activation, ventricular remodeling, pulmonary and systemic congestion, and major complications.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapter 25',
    status: 'Study sections available',
    accent: 'coral',
    icon: 'heart-pulse',
    sections: {
      overview: 'This case follows how myocardial injury or chronic pressure / volume overload produces ventricular dysfunction, reduced forward flow, increased filling pressures, and a self-perpetuating cycle of heart failure.',
      pathophysiology: 'Start with modifiable and non-modifiable risk factors, then follow ventricular dysfunction, reduced stroke volume / cardiac output, renal hypoperfusion, SNS / RAAS / ADH activation, fluid retention, increased preload and afterload, ventricular remodeling, and the separate left- and right-sided congestion pathways.',
      diagnostics: 'Review echocardiography, BNP / NT-proBNP, ECG / telemetry, chest X-ray, renal function, electrolytes, CBC, liver profile, and troponin when ischemia or acute coronary syndrome is suspected.',
      medications: 'Study evidence-based beta-blockers, ACE inhibitors / ARBs / ARNI, mineralocorticoid receptor antagonists, SGLT2 inhibitors, loop diuretics, and acute decompensation support. Treatment depends on stability, blood pressure, renal function, potassium, and volume status.',
      ncp: 'Connect decreased cardiac output, excess fluid volume, impaired gas exchange, and decreased activity tolerance to the actual assessment findings. Prioritize according to the patient’s current instability and evidence.'
    }
  },
  {
    id: 'dka',
    number: '04',
    title: 'Diabetic Ketoacidosis',
    shortTitle: 'DKA',
    category: 'Endocrine',
    subtitle: 'Insulin deficiency with hyperglycemia and metabolic acidosis',
    description: 'Follow insulin deficiency, counter-regulatory hormones, lipolysis, ketone production, osmotic diuresis, dehydration, electrolyte shifts, and treatment-related risks.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapter 46',
    status: 'Study sections available',
    accent: 'violet',
    icon: 'activity',
    sections: {
      overview: 'This case explains how absolute or marked insulin deficiency and increased counter-regulatory hormones cause hyperglycemia, ketone accumulation, metabolic acidosis, dehydration, and electrolyte depletion.',
      pathophysiology: 'Trace decreased / missed insulin or illness and stress through reduced cellular glucose use, increased hepatic glucose production, lipolysis, free fatty acids, hepatic ketogenesis, ketone-body accumulation, metabolic acidosis, glycosuria, osmotic diuresis, and volume / potassium loss.',
      diagnostics: 'Review serum glucose, serum and urine ketones, beta-hydroxybutyrate, ABG / bicarbonate, serum osmolality, electrolytes, BUN, creatinine, urinalysis, and ECG / telemetry when potassium disturbance is present.',
      medications: 'Study continuous IV regular insulin, initial isotonic fluid replacement, potassium replacement guided by serum potassium and urine output, dextrose addition as glucose falls, and treatment of the precipitating illness.',
      ncp: 'Connect deficient fluid volume, risk for electrolyte imbalance, risk for unstable blood glucose level, and acute confusion to the patient’s actual findings. Monitor potassium closely because insulin shifts potassium into cells.'
    }
  },
  {
    id: 'hhs',
    number: '05',
    title: 'Hyperglycemic Hyperosmolar Syndrome',
    shortTitle: 'HHS',
    category: 'Endocrine',
    subtitle: 'Severe hyperglycemia, hyperosmolality, and profound dehydration',
    description: 'Understand relative insulin deficiency, persistent hyperglycemia, osmotic diuresis, extreme water loss, hyperosmolality, cerebral dehydration, and neurologic deterioration.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapter 46',
    status: 'Study sections available',
    accent: 'violet',
    icon: 'activity',
    sections: {
      overview: 'This case follows relative insulin deficiency and increased insulin demand, producing marked hyperglycemia with profound dehydration and hyperosmolality. Ketosis and ketoacidosis are usually minimal or absent.',
      pathophysiology: 'Trace type 2 diabetes / insulin resistance and acute illness through relative insulin deficiency, reduced peripheral glucose utilization, increased hepatic glucose production, persistent hyperglycemia, glycosuria, osmotic diuresis, massive water and electrolyte loss, hyperosmolality, intracellular / cerebral dehydration, and neurologic dysfunction.',
      diagnostics: 'Review serum glucose, serum osmolality, sodium and other electrolytes, ABG / bicarbonate, urinalysis, BUN / creatinine, and serial neurologic assessment. Compare the minimal / absent ketosis and near-normal pH with DKA.',
      medications: 'Fluid replacement is primary initially. Review 0.9% or 0.45% saline selection according to sodium and volume status, low-rate IV insulin for persistent hyperglycemia, potassium replacement when indicated, dextrose addition as glucose falls, and treatment of the underlying cause.',
      ncp: 'Connect deficient fluid volume, risk for electrolyte imbalance, risk for unstable blood glucose level, and acute confusion to actual assessment findings. Monitor neurologic status and fluid / cardiac / renal response during correction.'
    }
  },
  {
    id: 'ckd',
    number: '06',
    title: 'Chronic Renal Failure',
    shortTitle: 'CRF / CKD',
    category: 'Renal',
    subtitle: 'Progressive loss of renal filtration and regulatory function',
    description: 'Trace persistent renal injury and declining GFR into uremia, fluid and electrolyte retention, anemia, mineral-bone disorder, acidosis, and end-stage kidney disease.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapter 48',
    status: 'Study sections available',
    accent: 'teal',
    icon: 'stethoscope',
    sections: {
      overview: 'This case follows persistent kidney damage for three months or longer, progressive glomerular dysfunction, declining GFR, and loss of renal excretory, regulatory, and endocrine functions.',
      pathophysiology: 'Start with modifiable and non-modifiable risk factors, then follow ongoing renal injury, progressive glomerular dysfunction, decreased GFR, retention of uremic wastes, sodium / water and potassium retention, decreased erythropoietin, phosphate retention, reduced active vitamin D, secondary hyperparathyroidism, and metabolic acidosis.',
      diagnostics: 'Review eGFR and CKD staging, serum creatinine / BUN, urinalysis and proteinuria, serum potassium, phosphate, calcium, CBC / hemoglobin / hematocrit, iron studies, serum CO₂ / ABG, renal ultrasound, ECG, and urine output / fluid trends.',
      medications: 'Study individualized fluid / sodium and renal-diet management, antihypertensive / cardiac therapy, diuretics when indicated, potassium-lowering therapies, phosphate binders, erythropoiesis-stimulating agents, iron, active vitamin D / calcium, sodium bicarbonate, and renal replacement therapy when indicated.',
      ncp: 'The map identifies Excess Fluid Volume as NCP priority 1 and Risk for Electrolyte Imbalance as priority 2. Validate each diagnosis against the patient’s actual findings and current renal status.'
    }
  },
  {
    id: 'tbi',
    number: '07',
    title: 'Severe TBI with Multi-Organ Failure and ARDS',
    shortTitle: 'TBI / MODS / ARDS',
    category: 'Neurological / Respiratory',
    subtitle: 'Secondary brain injury with systemic hypoperfusion and respiratory failure',
    description: 'Connect primary and secondary brain injury, raised intracranial pressure, reduced cerebral perfusion, systemic hypoperfusion, multi-organ dysfunction, and ARDS.',
    chapter: 'Brunner & Suddarth, 15th edition — Chapters 11, 19 and 63',
    status: 'Study sections available',
    accent: 'coral',
    icon: 'brain',
    sections: {
      overview: 'This integrated case follows severe traumatic brain injury from the initial mechanical insult through secondary brain injury, raised intracranial pressure, reduced cerebral perfusion, systemic hypoperfusion, multi-organ dysfunction, and acute respiratory distress syndrome.',
      pathophysiology: 'Trace modifiable and non-modifiable risk factors through high-energy head trauma, primary focal / rotational injury, secondary brain injury, intracranial contributors and exhausted compensation, increased ICP, reduced CPP, and possible brain-stem herniation. In parallel, follow systemic insults and persistent hypoperfusion into cellular injury, MODS, alveolar-capillary injury, permeability edema, surfactant dysfunction, alveolar collapse, V/Q mismatch, shunt, and refractory hypoxemia.',
      diagnostics: 'Review noncontrast head CT, brain MRI when indicated, serial neurologic examination / GCS, ICP / CPP monitoring in selected severe TBI, serum lactate, ABG / SpO₂, chest X-ray, PaO₂ / FiO₂ ratio, and serial renal, hepatic, hematologic, and hemodynamic assessment.',
      medications: 'Study airway and oxygenation support, ICP-protective positioning, CSF drainage / ICP monitoring when indicated, seizure prevention / treatment, restoration of systemic perfusion, PEEP support, prone positioning when indicated, nutritional support, and treatment of the underlying insult such as infection or sepsis.',
      ncp: 'The map identifies Impaired Gas Exchange as NCP priority 1, Risk for Ineffective Cerebral Tissue Perfusion as priority 2, and Risk for Shock as priority 3. Confirm risk diagnoses and ranking against the actual assessment and whether shock or impaired perfusion is already established.'
    }
  },
];

export const plannedCases = [
  { number: '08', title: 'GI Bleeding / Peptic Ulcer Disease', category: 'Gastrointestinal' },
  { number: '09', title: 'Liver Failure / Cirrhosis', category: 'Gastrointestinal' },
  { number: '10', title: 'CVA / Acute Ischemic Stroke', category: 'Neurological' },
  { number: '11', title: 'Shock', category: 'Cardiovascular' },
  { number: '12', title: 'Acute Respiratory Failure / ARDS', category: 'Respiratory' },
  { number: '13', title: 'Hyperthyroidism / Hypothyroidism', category: 'Endocrine' }
];
