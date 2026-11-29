export const additionalCaseLearning = {
  "chf": {
    "diagnostics": [
      {
        "title": "Echocardiography",
        "purpose": "Assesses EF, chamber size, systolic / diastolic function, and valve structure.",
        "findings": [
          "HFrEF: impaired contraction and reduced EF.",
          "HFpEF: stiff / poorly relaxing ventricle with impaired filling; EF may remain preserved.",
          "Assesses chamber and valve structure."
        ],
        "interpretation": "A preserved EF does not exclude heart failure. Relate echo findings to symptoms, filling pressure, congestion, and the full assessment.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "BNP / NT-proBNP",
        "purpose": "Supports HF evaluation by reflecting cardiac chamber stretch.",
        "findings": [
          "Stretched chambers release natriuretic peptides.",
          "Use trends to support evaluation and monitoring."
        ],
        "interpretation": "Interpret peptide levels together with symptoms, renal function, and other clinical findings rather than in isolation.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "ECG / telemetry",
        "purpose": "Identifies ischemia, rhythm, and conduction abnormalities.",
        "findings": [
          "Assess dysrhythmias and conduction changes.",
          "Look for evidence of ischemia or prior myocardial injury."
        ],
        "interpretation": "Myocardial stretch, ischemia, and electrolyte shifts may trigger dysrhythmias; correlate ECG changes with perfusion and symptoms.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "Chest X-ray",
        "purpose": "Evaluates cardiac size and pulmonary vascular congestion / edema.",
        "findings": [
          "May show cardiomegaly.",
          "May demonstrate pulmonary vascular congestion or pulmonary edema."
        ],
        "interpretation": "Correlate imaging with dyspnea, orthopnea, crackles, SpO₂, and fluid status.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "Laboratory tests",
        "purpose": "Assesses renal, electrolyte, hematologic, hepatic, and possible ischemic effects.",
        "findings": [
          "Renal function and electrolytes help assess kidney function and treatment-related shifts.",
          "CBC and liver profile assess systemic effects.",
          "Troponin when ischemia / acute coronary syndrome is suspected."
        ],
        "interpretation": "Trend results with I&O, daily weight, blood pressure, oxygenation, and the patient's clinical status.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      }
    ],
    "medications": [
      {
        "title": "RAAS blockade / ARNI",
        "group": "Reduces vasoconstriction and adverse remodeling",
        "examples": "ACE inhibitor / ARB or sacubitril–valsartan when appropriate.",
        "rationale": "Reduces angiotensin-mediated vasoconstriction and neurohormonal effects that contribute to increased afterload and remodeling.",
        "watch": "Monitor BP, renal function, and potassium; selection and transition require a prescribed plan.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "Evidence-based beta-blockers",
        "group": "Reduces chronic sympathetic workload",
        "examples": "Carvedilol, metoprolol succinate, or bisoprolol.",
        "rationale": "Limits sustained sympathetic stimulation and is used as chronic therapy when the patient is clinically stable.",
        "watch": "Monitor heart rate, BP, perfusion, and congestion. Initiation / titration is not treated as an acute pulmonary-edema intervention.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "MRA and SGLT2 inhibitors",
        "group": "Selected chronic heart-failure disease-modifying therapy",
        "examples": "Spironolactone / eplerenone; dapagliflozin / empagliflozin.",
        "rationale": "These drug groups are included in selected chronic HF treatment to reduce adverse outcomes and counter mechanisms contributing to HF progression.",
        "watch": "Monitor renal function, potassium (particularly with MRA), volume status, and contraindications.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "Loop diuretics",
        "group": "Reduces pulmonary and systemic congestion",
        "examples": "Furosemide or bumetanide.",
        "rationale": "Promotes sodium and water excretion to relieve excess fluid volume and congestion.",
        "watch": "Monitor I&O, daily weight, BP, renal function, and electrolytes; watch for excessive volume depletion.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      },
      {
        "title": "Acute decompensation support",
        "group": "Treats congestion and supports oxygenation / perfusion",
        "examples": "Oxygen when hypoxemic; IV loop diuretic; vasodilator if BP permits; ventilatory / inotropic support when indicated.",
        "rationale": "Addresses acute pulmonary congestion, impaired oxygenation, and hemodynamic compromise while the precipitating cause is managed.",
        "watch": "Oxygen is guided by oxygenation. Vasodilators depend on BP; ventilatory and inotropic support are reserved for appropriate indications.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 25."
      }
    ],
    "ncpDiagnoses": [
      {
        "label": "Decreased Cardiac Output",
        "link": "Ventricular dysfunction → reduced stroke volume / cardiac output",
        "note": "Support with actual hemodynamic and perfusion findings."
      },
      {
        "label": "Excess Fluid Volume",
        "link": "SNS / RAAS / ADH → sodium and water retention → increased preload / congestion",
        "note": "Support with edema, JVD, weight gain, crackles, or other assessment findings."
      },
      {
        "label": "Impaired Gas Exchange",
        "link": "Pulmonary venous / capillary pressure → pulmonary edema → impaired gas transfer",
        "note": "Support with respiratory and oxygenation findings."
      },
      {
        "label": "Decreased Activity Tolerance",
        "link": "Reduced forward perfusion / congestion → fatigue and reduced exercise tolerance",
        "note": "Support with the patient's response to activity."
      }
    ]
  },
  "dka": {
    "diagnostics": [
      {
        "title": "Serum glucose",
        "purpose": "Identifies hyperglycemia and follows response to treatment.",
        "findings": [
          "The map describes glucose commonly above 250 mg/dL.",
          "Glucose may fall before ketones and acidosis have resolved."
        ],
        "interpretation": "Do not use glucose alone to determine DKA resolution; assess ketones, pH / bicarbonate, fluid status, and electrolytes.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "Serum / urine ketones",
        "purpose": "Detects ketone accumulation caused by hepatic ketogenesis.",
        "findings": [
          "Ketones are present in DKA.",
          "The map lists beta-hydroxybutyrate, acetoacetate, and acetone.",
          "Urine glucose / ketones support the metabolic picture."
        ],
        "interpretation": "Interpret with glucose and acid–base status. Ketone accumulation is central to the DKA process.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "ABG / bicarbonate",
        "purpose": "Assesses ketone-related metabolic acidosis.",
        "findings": [
          "The map describes arterial pH below 7.3.",
          "Plasma HCO₃⁻ is described as below 15 mEq/L.",
          "Kussmaul respirations represent respiratory compensation."
        ],
        "interpretation": "Follow pH and bicarbonate trends during correction; respiratory compensation does not itself mean the acidosis has resolved.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "Electrolytes, BUN, and creatinine",
        "purpose": "Assesses electrolyte loss / shifts and renal effects of dehydration.",
        "findings": [
          "Assess Na⁺, K⁺, and Cl⁻.",
          "Serum K⁺ may initially be normal / high despite total-body potassium depletion.",
          "Insulin shifts K⁺ into cells and serum K⁺ may fall rapidly.",
          "BUN / creatinine may rise with renal hypoperfusion."
        ],
        "interpretation": "A normal or high initial K⁺ does not mean total-body stores are adequate. Trend labs, ECG, and urine output during treatment.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "Serum osmolality, urinalysis, and ECG",
        "purpose": "Assesses hypertonicity, glycosuria / ketonuria, and potassium-related rhythm effects.",
        "findings": [
          "The map lists DKA serum osmolality commonly around 275–320 mOsm/L.",
          "Glycosuria and ketonuria support the metabolic picture.",
          "ECG / telemetry monitors rhythm changes during potassium disturbance."
        ],
        "interpretation": "Use these results with glucose, ketones, pH, electrolytes, and clinical status.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      }
    ],
    "medications": [
      {
        "title": "Continuous IV regular insulin",
        "group": "Suppresses hepatic glucose output, lipolysis, and ketogenesis",
        "examples": "Continuous IV regular insulin under the DKA protocol.",
        "rationale": "Insulin reduces hepatic glucose production and suppresses fat breakdown and ketone production.",
        "watch": "Monitor glucose and potassium closely. Insulin shifts potassium into cells and can rapidly lower serum K⁺.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "IV fluid replacement",
        "group": "Restores circulating volume and renal perfusion",
        "examples": "0.9% NS initially; subsequent fluid type / rate guided by volume status and sodium.",
        "rationale": "Osmotic diuresis produces major water and electrolyte losses; replacement treats hypovolemia and supports renal perfusion.",
        "watch": "Monitor BP, HR, I&O, sodium, renal function, lung sounds, and signs of fluid overload.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "Potassium replacement",
        "group": "Prevents or corrects treatment-related hypokalemia",
        "examples": "Replacement when indicated by serum K⁺, urine output, ECG, and repeat labs.",
        "rationale": "Total-body K⁺ is depleted even when initial serum K⁺ is normal / high; insulin shifts extracellular K⁺ back into cells.",
        "watch": "Follow the ordered potassium protocol; assess renal function and urine output and monitor ECG / repeat K⁺.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "Dextrose-containing IV fluids",
        "group": "Allows insulin to continue as glucose falls",
        "examples": "Add glucose-containing IV fluids around 250–300 mg/dL as described in the map.",
        "rationale": "Insulin continues to suppress ketogenesis after glucose falls; dextrose reduces the risk of treatment-related hypoglycemia.",
        "watch": "Continue serial glucose monitoring and follow the prescribed DKA protocol.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4047."
      },
      {
        "title": "Treat trigger and reinforce sick-day / insulin education",
        "group": "Addresses the precipitating factor and reduces recurrence risk",
        "examples": "Assess and treat infection / acute illness; review insulin administration and pump / tubing function.",
        "rationale": "Missed insulin, delivery failure, infection, surgery, MI / stroke, or other stress can precipitate DKA.",
        "watch": "Do not advise stopping insulin without clinical guidance. Review the prescribed sick-day plan and access to insulin.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4048."
      }
    ],
    "ncpDiagnoses": [
      {
        "label": "Ineffective Health Self-Management",
        "link": "Missed insulin, administration errors, pump interruption, or sick-day management gaps",
        "note": "Use only when an actual management difficulty is identified."
      },
      {
        "label": "Risk for Unstable Blood Glucose Level",
        "link": "Insulin deficiency + counter-regulatory hormones → hyperglycemia",
        "note": "Assess glucose trends, insulin delivery, intake, and acute triggers."
      },
      {
        "label": "Deficient Fluid Volume",
        "link": "Glycosuria → osmotic diuresis → water / electrolyte loss → hypovolemia",
        "note": "Support with actual fluid-loss and perfusion findings."
      },
      {
        "label": "Risk for Electrolyte Imbalance",
        "link": "Urinary potassium loss + insulin-mediated intracellular shift",
        "note": "Monitor K⁺, renal function, urine output, and ECG."
      },
      {
        "label": "Acute Confusion",
        "link": "Severe metabolic disturbance / possible cerebral edema → neurologic deterioration",
        "note": "Use only when acute changes in mentation are observed."
      }
    ]
  },
  "hhs": {
    "diagnostics": [
      {
        "title": "Serum glucose",
        "purpose": "Identifies the marked and persistent hyperglycemia typical of HHS.",
        "findings": [
          "The map describes glucose usually above 600 mg/dL.",
          "Use serial testing to follow treatment response."
        ],
        "interpretation": "Interpret glucose with osmolality, sodium, hydration, and neurologic status.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "Serum osmolality",
        "purpose": "Assesses hypertonicity that draws water out of cells.",
        "findings": [
          "The map describes osmolality usually above 320 mOsm/kg.",
          "Persistent hyperosmolality causes intracellular / cerebral dehydration."
        ],
        "interpretation": "Relate osmolality to mental status and hydration; severe change may cause confusion, focal deficits, seizures, stupor, or coma.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "Serum sodium and other electrolytes",
        "purpose": "Assesses water / electrolyte depletion and shifts during correction.",
        "findings": [
          "Hypernatremia may develop when water loss exceeds sodium loss.",
          "Assess K⁺ and other electrolytes.",
          "Treatment-related potassium changes may affect cardiac rhythm."
        ],
        "interpretation": "Interpret sodium with glucose and hydration; trend potassium, renal function, urine output, and ECG as indicated.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "ABG / bicarbonate, ketones, and urinalysis",
        "purpose": "Distinguishes HHS from DKA by evaluating ketosis and acidosis.",
        "findings": [
          "pH and bicarbonate are usually near normal compared with DKA.",
          "Ketosis / ketoacidosis is usually absent or minimal.",
          "Urinalysis may show glycosuria with absent / minimal ketones."
        ],
        "interpretation": "HHS is marked hyperglycemia + hyperosmolality + profound dehydration, usually with minimal / absent ketosis. Significant acidosis needs further evaluation.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "BUN / creatinine and neurologic assessment",
        "purpose": "Assesses renal hypoperfusion and cerebral effects of hyperosmolality.",
        "findings": [
          "BUN / creatinine may rise with dehydration and reduced renal perfusion.",
          "Assess mental status, focal deficits, seizures, and level of consciousness serially."
        ],
        "interpretation": "Trend renal values with urine output and fluid balance. Neurologic deterioration requires prompt reassessment and reporting.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4049."
      }
    ],
    "medications": [
      {
        "title": "IV fluid replacement",
        "group": "Restores circulating volume; fluids are the initial priority",
        "examples": "0.9% or 0.45% NS based on sodium and volume depletion.",
        "rationale": "Osmotic diuresis causes massive water and electrolyte loss; fluid replacement supports intravascular volume and renal perfusion.",
        "watch": "Frequent vital signs, I&O, breath sounds, cardiac rhythm, sodium, and renal function are emphasized in the map.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "Low-rate IV insulin",
        "group": "Treats persistent hyperglycemia after initial fluid management",
        "examples": "Low-rate IV insulin under the HHS protocol.",
        "rationale": "Treats relative insulin deficiency and persistent hyperglycemia; the map emphasizes that fluids are primary initially.",
        "watch": "Monitor glucose and potassium and adjust to the patient's volume status and laboratory trends.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "Potassium replacement",
        "group": "Corrects potassium deficit when indicated",
        "examples": "Replace when urine output is adequate and labs / ECG support it.",
        "rationale": "Urinary losses and treatment-related shifts may cause potassium disturbance and dysrhythmias.",
        "watch": "Check urine output, renal function, K⁺, ECG, and repeat labs before and during replacement.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "Dextrose-containing IV fluids",
        "group": "Allows insulin to continue as glucose falls",
        "examples": "Add glucose-containing IV fluids around 250–300 mg/dL as described in the map.",
        "rationale": "Dextrose helps prevent hypoglycemia while insulin continues to correct the metabolic state.",
        "watch": "Continue serial glucose and electrolyte monitoring under the prescribed protocol.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      },
      {
        "title": "Treat underlying cause / trigger",
        "group": "Removes the precipitating stressor",
        "examples": "Identify and treat infection, acute illness, or a medication trigger.",
        "rationale": "Infection, stroke, MI, surgery, and physiologic stress increase insulin demand and can precipitate HHS.",
        "watch": "Review current medicines and acute illness; monitor response as the underlying cause is treated.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4047."
      }
    ],
    "ncpDiagnoses": [
      {
        "label": "Ineffective Health Self-Management",
        "link": "Type 2 diabetes / insulin resistance with management or fluid-replacement gaps",
        "note": "Use only when assessment identifies a self-management difficulty."
      },
      {
        "label": "Risk for Unstable Blood Glucose Level",
        "link": "Relative insulin deficiency + stress response → marked hyperglycemia",
        "note": "Assess glucose trends, medication triggers, diabetes history, and acute illness."
      },
      {
        "label": "Deficient Fluid Volume",
        "link": "Glycosuria → prolonged osmotic diuresis → massive water loss",
        "note": "Support with actual dehydration, hypotension, tachycardia, and I&O findings."
      },
      {
        "label": "Risk for Electrolyte Imbalance",
        "link": "Urinary water / electrolyte loss and treatment-related shifts",
        "note": "Monitor sodium, K⁺, renal function, urine output, and ECG."
      },
      {
        "label": "Acute Confusion",
        "link": "Hyperosmolality → cerebral dehydration → neurologic dysfunction",
        "note": "Use when altered mental status is present; assess serially."
      }
    ]
  },
  "ckd": {
    "diagnostics": [
      {
        "title": "Serum creatinine, BUN, and eGFR",
        "purpose": "Assesses renal filtration and CKD stage.",
        "findings": [
          "Creatinine / BUN rise as filtration declines.",
          "eGFR stages CKD: G1 ≥90; G2 60–89; G3 30–59; G4 15–29; G5 <15 mL/min/1.73 m².",
          "CKD damage or reduced GFR persists for at least 3 months."
        ],
        "interpretation": "Trend renal function over time; a single low eGFR does not by itself establish chronicity.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Urinalysis / proteinuria",
        "purpose": "Identifies kidney damage and progression risk.",
        "findings": [
          "Proteinuria and urinary casts indicate renal damage.",
          "Significant protein excretion is associated with faster progression."
        ],
        "interpretation": "Correlate urinalysis with eGFR and the clinical history; proteinuria can provide evidence of kidney damage.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Potassium and ECG",
        "purpose": "Detects hyperkalemia and its cardiac effects.",
        "findings": [
          "Potassium rises as renal excretion falls.",
          "Peaked T waves and conduction changes may occur.",
          "Severe hyperkalemia can cause dysrhythmia and cardiac arrest."
        ],
        "interpretation": "Correlate potassium with ECG, renal function, acidosis, dietary / medication sources, and clinical symptoms.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Serum CO₂ / ABG",
        "purpose": "Assesses impaired acid excretion and metabolic acidosis.",
        "findings": [
          "Acid and organic anions accumulate.",
          "Bicarbonate and pH may fall.",
          "The map notes increased respiratory rate / depth, headache, confusion, or drowsiness."
        ],
        "interpretation": "Review bicarbonate and pH alongside renal function and the patient's condition; dialysis may also correct acidosis.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "CBC / Hgb / Hct and iron studies",
        "purpose": "Assesses renal anemia and iron stores.",
        "findings": [
          "Reduced erythropoietin lowers marrow stimulation.",
          "Hemoglobin / hematocrit may decline.",
          "Check iron stores before and during ESA therapy."
        ],
        "interpretation": "Anemia may also reflect shortened RBC lifespan, nutrition issues, and GI blood loss; evaluate iron status and trend response.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Calcium, phosphate, PTH, active vitamin D, and imaging",
        "purpose": "Assesses mineral-bone disorder and complications of fluid retention.",
        "findings": [
          "Phosphate retention and reduced active vitamin D contribute to lower calcium and increased PTH.",
          "Renal ultrasound may show decreased renal mass in ESKD.",
          "Chest X-ray may show cardiomegaly / pulmonary edema."
        ],
        "interpretation": "Review mineral values together and correlate imaging with edema, dyspnea, and fluid status.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150; ESKD pp. 4182–4189."
      }
    ],
    "medications": [
      {
        "title": "Individualized renal diet and fluid / sodium control",
        "group": "Limits fluid expansion and dietary electrolyte burden",
        "examples": "Individualized protein, fluid, sodium, potassium, and phosphorus guidance with a renal dietitian.",
        "rationale": "Reduced excretion can cause fluid and electrolyte retention; dietary guidance is matched to CKD stage and laboratory findings.",
        "watch": "Monitor weight, I&O, BP, edema, electrolytes, and nutritional status; restrictions are individualized.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Diuretics and antihypertensive / cardiac therapy",
        "group": "Controls extracellular volume and blood-pressure burden",
        "examples": "Diuretics when indicated and prescribed antihypertensive / cardiac agents.",
        "rationale": "Volume and BP management can reduce edema and ongoing cardiovascular / renal stress.",
        "watch": "Monitor BP, daily weight, urine output, renal function, electrolytes, and volume depletion.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Hyperkalemia management",
        "group": "Reduces potassium-related conduction risk",
        "examples": "Diet / medication review; acute therapies as indicated; dialysis when needed.",
        "rationale": "Declining renal excretion allows potassium to accumulate; severe hyperkalemia can cause life-threatening dysrhythmias.",
        "watch": "Monitor ECG and repeat potassium values; urgent changes require prompt escalation under protocol.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Phosphate binders",
        "group": "Reduces intestinal phosphate absorption",
        "examples": "Calcium carbonate / acetate or sevelamer with meals.",
        "rationale": "Binders help manage phosphate retention as GFR declines.",
        "watch": "Give with meals as prescribed and monitor calcium, phosphate, and mineral-bone status.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "ESA and iron replacement",
        "group": "Treats selected renal anemia",
        "examples": "Recombinant erythropoiesis-stimulating agent and IV iron when deficiency is identified.",
        "rationale": "ESA supports RBC production when renal erythropoietin is reduced; iron is needed for effective erythropoiesis.",
        "watch": "Check iron stores and CBC; response to ESA takes weeks.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Sodium bicarbonate and calcium / active vitamin D",
        "group": "Addresses selected acidosis and mineral-bone changes",
        "examples": "Sodium bicarbonate for symptomatic acidosis; calcium / vitamin D supplements when prescribed.",
        "rationale": "These therapies may be used for selected acid-base and mineral-bone complications.",
        "watch": "Monitor bicarbonate / pH, calcium, phosphate, and for hypercalcemia; avoid unsupervised supplements.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150."
      },
      {
        "title": "Renal replacement therapy",
        "group": "Replaces selected filtration / fluid-removal functions when indicated",
        "examples": "Hemodialysis, peritoneal dialysis, or kidney transplantation for suitable patients.",
        "rationale": "Considered when stage 5 kidney function cannot sustain homeostasis or complications cannot be controlled.",
        "watch": "Need and timing depend on symptoms, complications, and the overall plan; not all CKD progresses to stage 5.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 48, pp. 4182–4189."
      }
    ],
    "ncpDiagnoses": [
      {
        "label": "Excess Fluid Volume",
        "priority": 1,
        "link": "Impaired sodium / water regulation → retention → expanded extracellular volume",
        "note": "Case-map priority 1; confirm with edema, weight gain, JVD, BP, crackles, or dyspnea."
      },
      {
        "label": "Risk for Electrolyte Imbalance",
        "priority": 2,
        "link": "Reduced potassium / phosphate excretion and impaired acid handling",
        "note": "Case-map priority 2; assess laboratory trends, ECG, and renal function."
      },
      {
        "label": "Decreased Activity Tolerance",
        "priority": 3,
        "link": "Reduced erythropoietin → renal anemia → reduced oxygen-carrying capacity",
        "note": "Case-map priority 3; support with fatigue, weakness, dyspnea, and response to activity."
      }
    ]
  },
  "tbi": {
    "diagnostics": [
      {
        "title": "Noncontrast head CT",
        "purpose": "Identifies acute hemorrhage and structural injury / mass effect.",
        "findings": [
          "Assesses hemorrhage / hematoma, contusion, skull fracture, mass effect, and midline shift."
        ],
        "interpretation": "Correlate imaging with the mechanism of injury, GCS, pupils, motor response, and neurologic trend.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63, pp. 5425–5428."
      },
      {
        "title": "Brain MRI",
        "purpose": "Assesses structural injury and diffuse axonal injury when indicated.",
        "findings": [
          "Provides further structural assessment.",
          "May be used when diffuse axonal injury is suspected and clinically appropriate."
        ],
        "interpretation": "MRI complements CT and is selected according to clinical stability and the diagnostic plan.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63."
      },
      {
        "title": "Serial neurologic examination / GCS",
        "purpose": "Detects evolving secondary brain injury and changes that may indicate rising ICP.",
        "findings": [
          "Trend LOC / responsiveness and GCS.",
          "Assess pupils and motor response.",
          "Watch for confusion, agitation, posturing, seizures, and reduced response to commands."
        ],
        "interpretation": "A change from baseline may be an early warning of neurologic deterioration; compare serial assessments and report changes.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63, pp. 5436–5438."
      },
      {
        "title": "ICP / CPP monitoring",
        "purpose": "Tracks intracranial pressure and cerebral perfusion in selected severe TBI.",
        "findings": [
          "Hemorrhage and cerebral edema can raise ICP.",
          "Rising ICP and / or systemic hypotension reduce CPP.",
          "Selected intraventricular devices may also drain CSF."
        ],
        "interpretation": "Interpret monitored ICP / CPP with blood pressure, neuro exam, and overall perfusion; this is used in selected severe TBI.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63, pp. 5436–5438."
      },
      {
        "title": "ABG / SpO₂ and serum lactate",
        "purpose": "Evaluates oxygenation, ventilation, and tissue oxygen delivery.",
        "findings": [
          "ABG / SpO₂ detect hypoxemia and hypercarbia.",
          "Serum lactate / perfusion trends may suggest inadequate tissue oxygen delivery."
        ],
        "interpretation": "Hypoxemia and hypercarbia can worsen secondary brain injury. Trend alongside airway status and perfusion.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63; Ch. 11, pp. 939–941."
      },
      {
        "title": "ARDS imaging and PaO₂ / FiO₂ ratio",
        "purpose": "Assesses pulmonary infiltrates and severity of oxygenation impairment.",
        "findings": [
          "Chest X-ray may show bilateral infiltrates.",
          "ABG / pulse oximetry trend hypoxemia and response to support.",
          "BNP / echocardiography help distinguish ARDS from cardiogenic pulmonary edema when unclear."
        ],
        "interpretation": "Interpret ratio and imaging with the clinical picture and possible cardiac contribution; no single measure replaces clinical assessment.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 19, pp. 1639–1643."
      },
      {
        "title": "Serial organ-function labs / severity tools",
        "purpose": "Monitors multi-organ dysfunction in critical illness.",
        "findings": [
          "Trend BUN / creatinine, bilirubin / LFTs, CBC / coagulation, urine output, and hemodynamic status.",
          "SOFA / APACHE / SAPS help anticipate organ dysfunction and mortality risk."
        ],
        "interpretation": "MODS involves altered function of two or more organs requiring support. Severity scores supplement clinical assessment.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 11, pp. 939–941."
      }
    ],
    "medications": [
      {
        "title": "Airway and oxygenation support",
        "group": "Protects the airway and limits secondary brain injury",
        "examples": "Secure airway / intubate if unable to protect it; support oxygenation and avoid hypercarbia.",
        "rationale": "Hypoxemia and hypercarbia worsen secondary brain injury; the map cites maintaining PaO₂ >90 mm Hg.",
        "watch": "Monitor airway protection, ABG / SpO₂, ventilation, and neurologic status; targets are individualized.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63."
      },
      {
        "title": "ICP-protective positioning / CSF drainage",
        "group": "Limits secondary increases in intracranial pressure",
        "examples": "Elevate HOB as prescribed, keep head / neck neutral, limit Valsalva; selected intraventricular devices monitor ICP and drain CSF.",
        "rationale": "Positioning supports venous drainage; CSF drainage can reduce intracranial volume when indicated.",
        "watch": "Follow neurosurgical orders and monitor neurologic findings, ICP / CPP when used, and hemodynamic response.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63, pp. 5436–5438."
      },
      {
        "title": "Osmotic therapy",
        "group": "Draws water from brain tissue",
        "examples": "Mannitol or 3% hypertonic saline as prescribed.",
        "rationale": "Osmotic therapy draws water from swollen brain tissue in selected cases of increased ICP / cerebral edema.",
        "watch": "Monitor serum osmolality, electrolytes, urine output, renal function, and hemodynamic response.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63."
      },
      {
        "title": "Seizure prevention / treatment",
        "group": "Prevents or treats seizures that increase cerebral oxygen demand",
        "examples": "Anticonvulsant agents when prescribed.",
        "rationale": "Seizures increase cerebral oxygen demand and can contribute to secondary hypoxia.",
        "watch": "Monitor seizure activity, LOC, and medication effects; use the ordered agent and duration.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 63."
      },
      {
        "title": "Restore perfusion / treat the initiating insult",
        "group": "Supports cerebral and systemic organ perfusion",
        "examples": "Treat hemorrhage / hypovolemia; IV fluids or vasopressors as indicated; treat infection / sepsis, aspiration, or other precipitating causes.",
        "rationale": "Persistent systemic hypotension and hypoperfusion reduce cerebral and organ oxygen delivery and may contribute to MODS.",
        "watch": "Trend BP, lactate / perfusion, urine output, renal / hepatic function, and response to support.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 11, pp. 939–941; Ch. 63."
      },
      {
        "title": "ARDS respiratory support",
        "group": "Supports oxygenation and alveolar recruitment",
        "examples": "PEEP support, prone positioning when indicated, intubation / mechanical ventilation for respiratory failure; selected sedation / analgesia ± paralysis.",
        "rationale": "ARDS causes edema, surfactant dysfunction, alveolar collapse, V/Q mismatch, shunt, and refractory hypoxemia.",
        "watch": "Monitor ABG / SpO₂, PaO₂ / FiO₂, hemodynamics, and ventilator response. These interventions are selected, not universal.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 19, pp. 1639–1643."
      },
      {
        "title": "Organ and nutritional support",
        "group": "Supports function during critical illness and hypercatabolism",
        "examples": "Renal replacement when indicated, vasoactive support, and nutritional support coordinated with the nutrition team.",
        "rationale": "MODS may require ventilation, renal, circulatory, and nutritional support.",
        "watch": "Trend organ-function measures, fluid balance, nutritional tolerance, and response.",
        "source": "Brunner & Suddarth, 15th ed., Ch. 11, pp. 939–941."
      }
    ],
    "ncpDiagnoses": [
      {
        "label": "Impaired Gas Exchange",
        "priority": 1,
        "link": "Alveolar-capillary injury → edema / collapse → V/Q mismatch and shunt → hypoxemia",
        "note": "Case-map priority 1; confirm with ABG / SpO₂ and respiratory findings."
      },
      {
        "label": "Risk for Ineffective Cerebral Tissue Perfusion",
        "priority": 2,
        "link": "Raised ICP and / or systemic hypotension → reduced CPP / cerebral blood flow",
        "note": "Case-map priority 2; evaluate neurologic trends, ICP / CPP when monitored, and systemic perfusion."
      },
      {
        "label": "Risk for Shock",
        "priority": 3,
        "link": "Severe trauma / hemorrhage / infection → persistent tissue hypoperfusion",
        "note": "Case-map priority 3. If shock is already established, select an appropriate problem-focused diagnosis instead of a risk diagnosis."
      }
    ]
  }
};
