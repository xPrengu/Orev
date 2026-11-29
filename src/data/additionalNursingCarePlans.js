const I = (action, rationale) => ({ action, rationale });
const P = (o) => ({
 id:o.id,title:o.title,subtitle:o.subtitle,priority:o.priority,
 assessment:{subjective:o.subjective,objective:o.objective},diagnosis:o.diagnosis,scientific:o.scientific,
 planning:{goal:o.goal,outcomes:o.outcomes},
 interventions:{independent:o.independent.map((x)=>I(...x)),dependent:o.dependent.map((x)=>I(...x)),collaborative:o.collaborative.map((x)=>I(...x))},
 evaluation:o.evaluation,source:o.source
});

export const additionalNursingCarePlans = {
  "chf": [
    {
      "id": "chf-decreased-co",
      "title": "Decreased Cardiac Output",
      "subtitle": "Reduced forward flow from ventricular dysfunction",
      "priority": "Suggested priority 1 · Hemodynamic stability",
      "assessment": {
        "subjective": [
          "Ask about fatigue, weakness, dizziness, palpitations, dyspnea, and reduced exercise tolerance.",
          "Ask about changes in urine output and ability to perform usual activities."
        ],
        "objective": [
          "Trend BP, HR, rhythm, peripheral pulses, skin temperature, capillary refill, mentation, and urine output.",
          "Assess for cool extremities, hypotension, tachycardia, oliguria, and signs of congestion.",
          "Review ECG / telemetry, echocardiography, renal function, and electrolytes when available."
        ]
      },
      "diagnosis": "Decreased Cardiac Output related to altered myocardial contractility and altered preload / afterload, supported by patient-specific findings such as hypotension, weak pulses, cool extremities, oliguria, or altered mentation when present.",
      "scientific": "Impaired ventricular contraction or filling reduces stroke volume and forward cardiac output. Neurohormonal compensation increases heart rate and vasoconstriction, but sustained workload and fluid retention can further impair pump function and tissue perfusion.",
      "planning": {
        "goal": "Maintain or improve effective cardiac output and systemic perfusion.",
        "outcomes": [
          "BP and heart rate remain within the individualized target range.",
          "Mentation, peripheral perfusion, and urine output remain stable or improve.",
          "No new signs of worsening low-output state are observed."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess BP, HR / rhythm, mentation, pulses, skin temperature, capillary refill, and urine output; compare trends with baseline.",
            "rationale": "These findings help identify reduced forward flow and early deterioration in organ perfusion."
          },
          {
            "action": "Cluster nursing care and provide rest during symptomatic or unstable periods.",
            "rationale": "Reducing exertion lowers myocardial oxygen demand."
          },
          {
            "action": "Position to ease breathing and support comfort, commonly with the head of bed elevated when tolerated.",
            "rationale": "Upright positioning can reduce respiratory discomfort associated with pulmonary congestion."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed heart-failure medications and monitor therapeutic response and adverse effects.",
            "rationale": "Therapy targets neurohormonal activation, congestion, and impaired ventricular function."
          },
          {
            "action": "Obtain ordered ECG, laboratory tests, and echocardiography; report significant changes.",
            "rationale": "Diagnostic trends help characterize ventricular function, rhythm, renal effects, and electrolyte disturbances."
          }
        ],
        "collaborative": [
          {
            "action": "Promptly communicate hypotension, new dysrhythmia, altered mentation, falling urine output, or worsening peripheral perfusion.",
            "rationale": "These may indicate worsening cardiac output or cardiogenic shock."
          },
          {
            "action": "Coordinate with the cardiac / medical team for individualized hemodynamic and volume management.",
            "rationale": "Heart-failure treatment depends on stability, BP, renal function, electrolytes, and congestion."
          }
        ]
      },
      "evaluation": [
        "Perfusion indicators remain stable or improve.",
        "Urine output and mentation are maintained.",
        "No new signs of cardiogenic shock or worsening dysrhythmia are observed."
      ],
      "source": "OREV Case 03 concept map; Brunner & Suddarth, 15th ed., Ch. 25. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed. Apply only when assessment supports the diagnosis."
    },
    {
      "id": "chf-gas",
      "title": "Impaired Gas Exchange",
      "subtitle": "Pulmonary congestion / edema affecting oxygen transfer",
      "priority": "Suggested priority 2 · Oxygenation when impaired",
      "assessment": {
        "subjective": [
          "Ask about dyspnea, orthopnea, paroxysmal nocturnal dyspnea, cough, and ability to lie flat.",
          "Ask about changes in activity tolerance and nighttime breathing."
        ],
        "objective": [
          "Assess RR, effort, lung sounds, SpO₂, skin color, and level of consciousness.",
          "Observe for crackles, tachypnea, cyanosis, frothy sputum, or respiratory distress.",
          "Review chest X-ray and ABG / oxygenation results when available."
        ]
      },
      "diagnosis": "Impaired Gas Exchange related to pulmonary fluid accumulation and impaired alveolar gas transfer, supported by hypoxemia or other actual respiratory findings when present.",
      "scientific": "Left-sided filling pressure can rise and transmit pressure backward into pulmonary veins and capillaries. Hydrostatic pressure moves fluid into lung interstitium and alveoli, interfering with expansion and gas transfer.",
      "planning": {
        "goal": "Maintain adequate oxygenation and reduce respiratory distress.",
        "outcomes": [
          "SpO₂ / ABG findings remain within the prescribed target.",
          "Work of breathing and dyspnea decrease.",
          "Lung sounds and respiratory status show improvement or no further deterioration."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess respiratory pattern, work of breathing, lung sounds, SpO₂, and mental status at the frequency indicated by acuity.",
            "rationale": "Frequent assessment identifies worsening pulmonary congestion and hypoxemia."
          },
          {
            "action": "Position upright / high-Fowler's as tolerated and minimize unnecessary exertion during acute dyspnea.",
            "rationale": "Upright positioning supports lung expansion and can ease breathing."
          },
          {
            "action": "Observe for acute pulmonary edema, including severe dyspnea, frothy sputum, cyanosis, or confusion; escalate promptly.",
            "rationale": "Acute pulmonary edema can rapidly compromise oxygenation and requires urgent treatment."
          }
        ],
        "dependent": [
          {
            "action": "Administer oxygen when hypoxemic and give prescribed IV loop diuretic / vasodilator therapy as ordered.",
            "rationale": "Oxygen treats hypoxemia; diuretics and selected vasodilators reduce congestion and filling pressure."
          },
          {
            "action": "Assist with ventilatory support when prescribed and monitor response.",
            "rationale": "Noninvasive or invasive support may be needed for severe respiratory distress or impaired oxygenation."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the provider and respiratory therapy for worsening hypoxemia or increased work of breathing.",
            "rationale": "Rapid escalation may be needed in acute pulmonary edema."
          },
          {
            "action": "Trend chest imaging, ABG / SpO₂, renal function, and fluid balance with the care team.",
            "rationale": "These measures help evaluate oxygenation and treatment response."
          }
        ]
      },
      "evaluation": [
        "Oxygenation remains within the prescribed target.",
        "Dyspnea and respiratory effort are reduced.",
        "No progression to severe pulmonary edema or respiratory failure is observed."
      ],
      "source": "OREV Case 03 concept map; Brunner & Suddarth, 15th ed., Ch. 25. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "chf-fluid",
      "title": "Excess Fluid Volume",
      "subtitle": "Sodium / water retention with pulmonary or systemic congestion",
      "priority": "Suggested priority 3 · Volume management",
      "assessment": {
        "subjective": [
          "Ask about rapid weight gain, swelling, abdominal distention, dyspnea, and reduced urine output.",
          "Review usual fluid and sodium intake and adherence to the individualized plan."
        ],
        "objective": [
          "Trend daily weight, I&O, BP, edema, JVD, lung sounds, and abdominal distention.",
          "Assess for crackles, ascites, hepatomegaly, and dependent edema.",
          "Review renal function and electrolytes."
        ]
      },
      "diagnosis": "Excess Fluid Volume related to compromised regulatory mechanisms and sodium / water retention, supported by actual findings such as edema, JVD, weight gain, crackles, or ascites.",
      "scientific": "Reduced effective renal perfusion and neurohormonal activation promote sodium and water retention. Increased circulating volume raises preload and filling pressure, worsening pulmonary and systemic congestion.",
      "planning": {
        "goal": "Reduce excess fluid while maintaining adequate perfusion and renal function.",
        "outcomes": [
          "Daily weight and edema trend toward the individualized goal.",
          "Respiratory congestion and JVD are reduced or stable.",
          "Electrolytes, BP, and renal function remain within monitored / prescribed limits."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Measure daily weight consistently and document intake and output.",
            "rationale": "Weight and fluid-balance trends help identify fluid accumulation or excessive fluid loss."
          },
          {
            "action": "Assess edema, JVD, lung sounds, abdominal distention, and dyspnea.",
            "rationale": "These findings help evaluate systemic and pulmonary congestion."
          },
          {
            "action": "Reinforce the individualized sodium / fluid plan and daily symptom / weight monitoring.",
            "rationale": "Individualized self-monitoring can support early recognition of worsening congestion."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed loop diuretics and monitor response.",
            "rationale": "Loop diuretics increase sodium and water excretion to reduce congestion."
          },
          {
            "action": "Monitor ordered renal function and electrolyte results and implement prescribed fluid / sodium guidance.",
            "rationale": "Renal function and electrolytes can change during diuresis and volume management."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the provider / dietitian to adjust fluid and sodium guidance to the patient's condition.",
            "rationale": "Needs vary with congestion, renal function, and treatment response."
          },
          {
            "action": "Report rapid weight gain, worsening edema, crackles, hypotension, or reduced urine output.",
            "rationale": "These may indicate worsening congestion or over-diuresis / impaired perfusion."
          }
        ]
      },
      "evaluation": [
        "Weight and fluid balance trend toward the individualized goal.",
        "Edema, JVD, and pulmonary congestion improve or remain controlled.",
        "Renal function and electrolytes are monitored without unrecognized deterioration."
      ],
      "source": "OREV Case 03 concept map; Brunner & Suddarth, 15th ed., Ch. 25. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
{
  "id": "chf-activity",
  "title": "Decreased Activity Tolerance",
  "subtitle": "Fatigue and limited exertion from reduced forward perfusion",
  "priority": "Additional · Functional tolerance",
  "assessment": {
    "subjective": [
      "Ask which activities cause fatigue, dyspnea, dizziness, or weakness.",
      "Ask how quickly symptoms resolve with rest and compare current ability with usual function."
    ],
    "objective": [
      "Assess response to activity, including HR, BP, RR, SpO₂, and recovery time.",
      "Observe fatigue, dyspnea, cool extremities, and reduced endurance.",
      "Review relevant cardiac function and anemia / renal findings when available."
    ]
  },
  "diagnosis": "Decreased Activity Tolerance related to imbalance between oxygen supply and demand secondary to reduced cardiac output, supported by actual activity-related fatigue, dyspnea, or weakness.",
  "scientific": "Reduced cardiac output and pulmonary / systemic congestion can limit oxygen delivery and increase the work required for activity. Symptoms may occur with exertion and improve with rest.",
  "planning": {
    "goal": "Support safe performance of essential activities without excessive cardiopulmonary stress.",
    "outcomes": [
      "The patient completes necessary activities within individualized tolerance.",
      "Symptoms and vital-sign changes during activity are reduced or recover with rest.",
      "The patient uses pacing and energy conservation."
    ]
  },
  "interventions": {
    "independent": [
      {
        "action": "Assess baseline function and monitor symptoms / vital signs before, during, and after activity.",
        "rationale": "Comparing response with baseline helps determine safe activity limits."
      },
      {
        "action": "Cluster care and alternate activity with rest periods.",
        "rationale": "Pacing reduces myocardial workload and helps prevent excessive fatigue."
      },
      {
        "action": "Teach energy-conservation strategies and encourage gradual activity as tolerated.",
        "rationale": "Energy conservation supports independence while avoiding overexertion."
      }
    ],
    "dependent": [
      {
        "action": "Provide prescribed oxygen or medication therapy when indicated and monitor response.",
        "rationale": "Treatment may improve oxygenation or reduce congestion / cardiac workload when clinically indicated."
      }
    ],
    "collaborative": [
      {
        "action": "Coordinate an individualized activity progression with the provider and rehabilitation team.",
        "rationale": "Graded activity should reflect cardiac stability and functional capacity."
      }
    ]
  },
  "evaluation": [
    "The patient completes essential activity within the individualized plan.",
    "Dyspnea / fatigue during exertion are reduced or recover with rest.",
    "The patient demonstrates pacing and energy-conservation strategies."
  ],
  "source": "OREV Case 03 concept map; Brunner & Suddarth, 15th ed., Ch. 25. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
}
  ],
  "dka": [
    {
      "id": "dka-fluid",
      "title": "Deficient Fluid Volume",
      "subtitle": "Osmotic diuresis causing dehydration and hypovolemia",
      "priority": "Suggested priority 1 · Circulating volume",
      "assessment": {
        "subjective": [
          "Ask about polyuria, polydipsia, thirst, weakness, vomiting, and reduced oral intake.",
          "Ask about duration of symptoms and recent fluid losses."
        ],
        "objective": [
          "Assess HR, BP / orthostatic changes, mucous membranes, skin turgor, capillary refill, and urine output.",
          "Monitor I&O, daily weight when appropriate, BUN / creatinine, sodium, and other electrolytes.",
          "Assess for hypotension, tachycardia, and signs of shock."
        ]
      },
      "diagnosis": "Deficient Fluid Volume related to osmotic diuresis and gastrointestinal fluid loss, supported by actual dehydration / hypovolemia findings such as dry mucosa, tachycardia, hypotension, or reduced urine output.",
      "scientific": "Hyperglycemia causes glycosuria; glucose in the renal tubules pulls water and electrolytes into the urine. Polyuria and possible vomiting reduce circulating volume and renal perfusion.",
      "planning": {
        "goal": "Restore circulating volume and maintain adequate tissue and renal perfusion.",
        "outcomes": [
          "BP, HR, mucous membranes, and perfusion improve toward baseline.",
          "Urine output and renal indices are monitored and improve as appropriate.",
          "Fluid replacement does not produce signs of overload."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess hydration, vital signs, mucous membranes, perfusion, and urine output serially.",
            "rationale": "Frequent reassessment identifies ongoing losses and response to fluid replacement."
          },
          {
            "action": "Measure and document all intake and output; note ongoing vomiting and polyuria.",
            "rationale": "Fluid-balance data help evaluate the degree of deficit and replacement response."
          },
          {
            "action": "Observe for crackles, increasing dyspnea, or edema during fluid replacement.",
            "rationale": "Over-replacement can cause fluid overload and pulmonary edema, especially in patients with cardiac / renal compromise."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed IV fluids, initially 0.9% NS as indicated by the treatment plan.",
            "rationale": "Isotonic fluid replacement supports intravascular volume and renal perfusion."
          },
          {
            "action": "Trend ordered electrolytes, BUN / creatinine, glucose, and vital signs.",
            "rationale": "Laboratory and hemodynamic trends help guide safe correction."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the medical team for ongoing fluid-rate / fluid-type reassessment.",
            "rationale": "Fluid needs change as perfusion, sodium, glucose, and renal function respond."
          },
          {
            "action": "Report persistent hypotension, worsening tachycardia, oliguria, or signs of pulmonary edema promptly.",
            "rationale": "These findings may indicate shock, AKI, or fluid-related complications."
          }
        ]
      },
      "evaluation": [
        "Hydration and perfusion findings improve.",
        "Urine output and renal indices are monitored and respond appropriately.",
        "No signs of hypovolemic shock or fluid overload develop."
      ],
      "source": "OREV Case 04 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4048. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "dka-electrolyte",
      "title": "Risk for Electrolyte Imbalance",
      "subtitle": "Total-body potassium depletion and treatment-related intracellular shift",
      "priority": "Suggested priority 2 · Potassium safety",
      "assessment": {
        "subjective": [
          "Ask about weakness, palpitations, muscle cramps, and changes in sensation.",
          "Ask about vomiting, polyuria, and recent insulin / fluid treatment."
        ],
        "objective": [
          "Trend serum potassium, sodium, chloride, BUN / creatinine, urine output, and ECG / telemetry.",
          "Observe for muscle weakness, dysrhythmias, and ECG conduction changes.",
          "Recognize that serum K⁺ may initially be normal / high despite total-body depletion."
        ]
      },
      "diagnosis": "Risk for Electrolyte Imbalance related to osmotic urinary losses and insulin-mediated intracellular potassium shift during DKA correction.",
      "scientific": "Potassium is lost in urine during osmotic diuresis. Insulin deficiency and acidosis shift potassium out of cells, potentially masking total-body depletion; insulin therapy then shifts K⁺ back into cells and serum levels may fall rapidly.",
      "planning": {
        "goal": "Maintain electrolyte balance and identify dangerous potassium changes early.",
        "outcomes": [
          "Serum potassium and other electrolytes remain within prescribed targets.",
          "ECG / telemetry shows no new potassium-related dysrhythmia.",
          "Urine output and renal function are considered before replacement."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess weakness, palpitations, muscle symptoms, and changes in cardiac rhythm.",
            "rationale": "Clinical changes may signal a developing electrolyte disturbance."
          },
          {
            "action": "Monitor ECG / telemetry and report new conduction or rhythm changes.",
            "rationale": "Potassium abnormalities can affect cardiac conduction and become life-threatening."
          },
          {
            "action": "Track I&O and renal function trends alongside electrolyte values.",
            "rationale": "Renal excretion and urine output influence safe potassium management."
          }
        ],
        "dependent": [
          {
            "action": "Obtain serial electrolyte results and administer potassium replacement only as prescribed and indicated.",
            "rationale": "Serial monitoring guides replacement while avoiding inappropriate potassium administration."
          },
          {
            "action": "Continue prescribed insulin / dextrose protocol with close glucose and potassium monitoring.",
            "rationale": "Insulin shifts K⁺ into cells; dextrose may be added as glucose falls so insulin can continue safely."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the provider / pharmacist regarding potassium replacement and timing of insulin when K⁺ is abnormal.",
            "rationale": "Safe DKA correction requires coordinated management of insulin and potassium."
          },
          {
            "action": "Report severe potassium changes, ECG abnormalities, or reduced urine output promptly.",
            "rationale": "These findings may require urgent changes in treatment."
          }
        ]
      },
      "evaluation": [
        "Potassium and other electrolytes remain within the prescribed target.",
        "No new ECG changes or dysrhythmias occur.",
        "Replacement and insulin therapy are monitored safely."
      ],
      "source": "OREV Case 04 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4048. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "dka-glucose",
      "title": "Risk for Unstable Blood Glucose Level",
      "subtitle": "Insulin deficiency and counter-regulatory hormone response",
      "priority": "Suggested priority 3 · Metabolic control",
      "assessment": {
        "subjective": [
          "Ask about missed insulin, dose / administration problems, pump interruption, illness, and sick-day practices.",
          "Ask about thirst, polyuria, nausea, vomiting, and symptoms of low or high glucose."
        ],
        "objective": [
          "Monitor serial blood glucose and ketones as ordered.",
          "Assess insulin delivery equipment / administration history when relevant.",
          "Monitor hydration, mental status, acid–base status, and electrolytes."
        ]
      },
      "diagnosis": "Risk for Unstable Blood Glucose Level related to marked insulin deficiency, increased counter-regulatory hormones, acute illness, or interruption of insulin delivery.",
      "scientific": "Insulin deficiency reduces cellular glucose use and removes restraint on hepatic glucose production. Counter-regulatory hormones further increase glucose production and contribute to hyperglycemia.",
      "planning": {
        "goal": "Maintain glucose within the treatment target while ketogenesis and acidosis are corrected.",
        "outcomes": [
          "Blood glucose trends toward the prescribed target without abrupt unrecognized changes.",
          "Ketone and acid–base trends improve under the treatment plan.",
          "No treatment-related hypoglycemia occurs."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Monitor glucose trends and observe for symptoms of hyperglycemia or hypoglycemia.",
            "rationale": "Frequent assessment supports timely recognition of metabolic change."
          },
          {
            "action": "Review prescribed insulin administration, pump / tubing function, and recent missed doses without assigning blame.",
            "rationale": "Identifying delivery problems helps address the precipitating factor."
          },
          {
            "action": "Assess for infection or other acute illness and communicate possible triggers.",
            "rationale": "Treating the precipitating cause is part of DKA management."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed IV regular insulin and glucose-containing IV fluids as directed by the protocol.",
            "rationale": "Insulin suppresses hepatic glucose output and ketogenesis; dextrose supports continued insulin as glucose falls."
          },
          {
            "action": "Obtain ordered serial glucose, ketone, electrolyte, and acid–base measurements.",
            "rationale": "These values are used together to assess correction, not glucose alone."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the medical team to evaluate response and any precipitating infection / illness.",
            "rationale": "Metabolic treatment and trigger management proceed together."
          },
          {
            "action": "Arrange diabetes education / support for insulin delivery and sick-day planning before discharge when appropriate.",
            "rationale": "Education may reduce recurrence from missed insulin or failure to adapt the plan during illness."
          }
        ]
      },
      "evaluation": [
        "Glucose trends toward target without hypoglycemia.",
        "Ketones and acidosis improve under the prescribed treatment plan.",
        "The precipitating issue is identified and addressed."
      ],
      "source": "OREV Case 04 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4048. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "dka-confusion",
      "title": "Acute Confusion",
      "subtitle": "Additional / conditional diagnosis for altered mental status",
      "priority": "Additional · Use when confusion is present",
      "assessment": {
        "subjective": [
          "Ask the patient about new difficulty thinking, feeling disoriented, or unusual perceptual changes when able.",
          "Obtain baseline mental status from family / support person when available."
        ],
        "objective": [
          "Assess LOC, orientation, behavior, GCS when appropriate, and neurologic changes.",
          "Monitor glucose, osmolality, hydration, and treatment response.",
          "Watch for worsening lethargy, stupor, or signs concerning for cerebral edema."
        ]
      },
      "diagnosis": "Acute Confusion related to acute metabolic disturbance, supported by an observed change in attention, orientation, behavior, or level of consciousness.",
      "scientific": "Severe metabolic derangement and dehydration can impair neurologic function. Cerebral edema is a severe potential complication requiring close neurologic monitoring.",
      "planning": {
        "goal": "Maintain or improve neurologic status and detect deterioration promptly.",
        "outcomes": [
          "Mental status remains stable or improves toward baseline.",
          "No new seizure, stupor, or progressive neurologic deterioration occurs."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Perform and document serial neurologic checks appropriate to acuity.",
            "rationale": "Trends help identify worsening neurologic status."
          },
          {
            "action": "Maintain a safe environment and orient the patient calmly as needed.",
            "rationale": "Support reduces injury risk and can help a confused patient."
          },
          {
            "action": "Report sudden change in LOC, severe headache, seizure, or focal neurologic change immediately.",
            "rationale": "These may indicate serious neurologic complications."
          }
        ],
        "dependent": [
          {
            "action": "Monitor ordered glucose, electrolytes, osmolality, and other tests.",
            "rationale": "Metabolic trends help identify contributors to neurologic change."
          },
          {
            "action": "Implement prescribed treatment and monitoring for suspected cerebral edema or other neurologic complication.",
            "rationale": "Prompt treatment is required for potentially fatal neurologic deterioration."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate urgent evaluation for new or worsening neurologic findings.",
            "rationale": "Acute changes require rapid medical reassessment."
          },
          {
            "action": "Involve family / support person for baseline behavior and orientation when appropriate.",
            "rationale": "Baseline information helps determine whether a change is acute."
          }
        ]
      },
      "evaluation": [
        "Mental status is stable or returns toward baseline.",
        "No further neurologic deterioration is identified."
      ],
      "source": "OREV Case 04 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4048. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "dka-self-management",
      "title": "Ineffective Health Self-Management",
      "subtitle": "Additional / conditional diagnosis for diabetes or insulin-regimen difficulties",
      "priority": "Additional · Education / discharge focus",
      "assessment": {
        "subjective": [
          "Ask the patient to describe the insulin schedule, supplies, pump use, and sick-day plan.",
          "Explore barriers such as access, understanding, routines, adverse effects, or support."
        ],
        "objective": [
          "Review missed doses, administration errors, or pump interruption when identified.",
          "Assess ability to demonstrate insulin administration and explain when to seek help."
        ]
      },
      "diagnosis": "Ineffective Health Self-Management related to identified barriers in following the prescribed insulin / sick-day regimen.",
      "scientific": "Insulin omission, administration error, or delivery failure can precipitate marked insulin deficiency and DKA. Education must address the actual barrier rather than assume nonadherence.",
      "planning": {
        "goal": "Improve the patient's ability to follow the agreed diabetes and sick-day management plan.",
        "outcomes": [
          "The patient explains the prescribed insulin routine and sick-day instructions.",
          "The patient identifies when and how to seek help for illness or delivery problems."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess understanding and barriers without judgment.",
            "rationale": "A clear picture of barriers supports practical individualized education."
          },
          {
            "action": "Teach that prescribed insulin should not be stopped without clinician guidance and review the sick-day plan.",
            "rationale": "Insulin omission during illness can worsen insulin deficiency and trigger DKA."
          },
          {
            "action": "Use teach-back for insulin administration, storage, and pump / tubing troubleshooting within the patient's prescribed regimen.",
            "rationale": "Teach-back checks understanding and identifies areas needing reinforcement."
          }
        ],
        "dependent": [
          {
            "action": "Refer for diabetes educator review and prescribed regimen clarification.",
            "rationale": "Specialist teaching supports safe self-management."
          },
          {
            "action": "Arrange ordered supplies / follow-up referrals when available.",
            "rationale": "Access to equipment and follow-up can support safe regimen execution."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the diabetes care team, pharmacist, and family / support person as appropriate.",
            "rationale": "Shared planning helps address regimen complexity and practical barriers."
          },
          {
            "action": "Confirm follow-up and escalation instructions before discharge.",
            "rationale": "A clear plan supports early response to recurrent hyperglycemia or illness."
          }
        ]
      },
      "evaluation": [
        "The patient accurately explains the insulin and sick-day plan.",
        "The patient identifies specific actions for missed doses, pump problems, or acute illness."
      ],
      "source": "OREV Case 04 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4038–4048. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    }
  ],
  "hhs": [
    {
      "id": "hhs-fluid",
      "title": "Deficient Fluid Volume",
      "subtitle": "Profound dehydration from prolonged osmotic diuresis",
      "priority": "Suggested priority 1 · Circulating volume",
      "assessment": {
        "subjective": [
          "Ask about prolonged polyuria, intense thirst, weakness, and ability to maintain oral fluids.",
          "Ask about recent illness, intake, and duration of symptoms."
        ],
        "objective": [
          "Assess BP, HR, mucous membranes, skin turgor, capillary refill, urine output, and level of consciousness.",
          "Trend I&O, sodium, potassium, BUN / creatinine, and serum osmolality.",
          "Observe for hypotension, reduced urine output, and signs of shock."
        ]
      },
      "diagnosis": "Deficient Fluid Volume related to prolonged osmotic diuresis and inadequate replacement of urinary water losses, supported by actual dehydration / hypovolemia findings.",
      "scientific": "Severe hyperglycemia causes glycosuria and osmotic diuresis. Prolonged urinary losses remove large amounts of water and electrolytes, decreasing intravascular volume and renal perfusion.",
      "planning": {
        "goal": "Restore intravascular volume and improve tissue / renal perfusion without causing fluid overload.",
        "outcomes": [
          "Vital signs, mucous membranes, and perfusion improve toward baseline.",
          "Urine output and renal indices are monitored and respond appropriately.",
          "No signs of fluid overload or pulmonary edema develop."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess hydration and hemodynamic status serially, including mental status and urine output.",
            "rationale": "Frequent reassessment identifies persistent dehydration and response to therapy."
          },
          {
            "action": "Record I&O and monitor weight / vital-sign trends as appropriate.",
            "rationale": "Trends help estimate continuing losses and replacement response."
          },
          {
            "action": "Assess breath sounds, edema, and work of breathing during fluid replacement.",
            "rationale": "Older adults and patients with cardiac / renal impairment may be vulnerable to fluid overload."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed 0.9% or 0.45% NS according to sodium and volume status.",
            "rationale": "Fluid replacement is the initial priority and supports circulating volume / renal perfusion."
          },
          {
            "action": "Obtain ordered electrolytes, osmolality, BUN / creatinine, and glucose.",
            "rationale": "Results guide safe fluid and insulin correction."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate fluid type / rate reassessment with the medical team.",
            "rationale": "HHS replacement is individualized to sodium, volume depletion, renal function, and response."
          },
          {
            "action": "Report hypotension, oliguria, worsening confusion, crackles, or increasing respiratory distress promptly.",
            "rationale": "These may indicate shock, neurologic deterioration, AKI, or fluid overload."
          }
        ]
      },
      "evaluation": [
        "Perfusion and hydration findings improve.",
        "Renal function and urine output are monitored and respond.",
        "No unrecognized shock or fluid overload occurs."
      ],
      "source": "OREV Case 05 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4049. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "hhs-confusion",
      "title": "Acute Confusion",
      "subtitle": "Hyperosmolality-related cerebral dehydration",
      "priority": "Suggested priority 2 · Neurologic status",
      "assessment": {
        "subjective": [
          "Ask about new confusion, visual / perceptual changes, or unusual behavior when the patient can respond.",
          "Obtain usual cognition and behavior from family / support person when available."
        ],
        "objective": [
          "Assess LOC, orientation, behavior, focal deficits, seizures, and response to commands serially.",
          "Trend serum osmolality, sodium, glucose, and renal indices.",
          "Watch for lethargy, hallucinations, hemiparesis, stupor, or coma."
        ]
      },
      "diagnosis": "Acute Confusion related to severe hyperosmolality and cerebral dehydration, supported by an observed acute change in cognition / level of consciousness.",
      "scientific": "Severe extracellular hypertonicity shifts water out of cells. Persistent hyperosmolality causes intracellular and cerebral dehydration, producing neurologic dysfunction.",
      "planning": {
        "goal": "Maintain safety and detect neurologic deterioration while the hyperosmolar state is corrected.",
        "outcomes": [
          "Mental status remains stable or improves toward baseline.",
          "No new focal deficit, seizure, stupor, or coma occurs.",
          "Neurologic changes are reported and addressed promptly."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Perform serial neurologic assessment and compare with baseline.",
            "rationale": "Trends help identify worsening cerebral dysfunction."
          },
          {
            "action": "Maintain safety precautions and provide calm reorientation as appropriate.",
            "rationale": "Confusion and reduced alertness increase risk of injury."
          },
          {
            "action": "Observe for focal deficits, seizure activity, or sudden decline in responsiveness.",
            "rationale": "These may indicate severe neurologic involvement and need urgent evaluation."
          }
        ],
        "dependent": [
          {
            "action": "Monitor ordered glucose, sodium, osmolality, and renal function.",
            "rationale": "These trends help assess the hyperosmolar state and its correction."
          },
          {
            "action": "Implement prescribed fluid / insulin correction and neurologic monitoring plan.",
            "rationale": "Gradual, carefully monitored correction is needed to address the metabolic disturbance."
          }
        ],
        "collaborative": [
          {
            "action": "Report new or worsening neurologic findings immediately.",
            "rationale": "Rapid reassessment is required for neurologic deterioration."
          },
          {
            "action": "Coordinate care with the medical team and family / support person to establish baseline and monitor response.",
            "rationale": "Baseline information and coordinated monitoring support safer evaluation."
          }
        ]
      },
      "evaluation": [
        "Mental status is stable or improves.",
        "No new seizure, focal deficit, stupor, or coma is observed."
      ],
      "source": "OREV Case 05 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4049. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "hhs-electrolyte",
      "title": "Risk for Electrolyte Imbalance",
      "subtitle": "Large urinary electrolyte losses and treatment-related shifts",
      "priority": "Suggested priority 3 · Electrolyte monitoring",
      "assessment": {
        "subjective": [
          "Ask about weakness, palpitations, muscle cramps, vomiting, and fluid intake when possible.",
          "Ask about current medicines and recent changes that may affect glucose / electrolytes."
        ],
        "objective": [
          "Trend sodium, potassium, renal function, urine output, and ECG / telemetry when indicated.",
          "Assess for tachycardia, hypotension, weakness, and rhythm changes.",
          "Monitor glucose and osmolality during correction."
        ]
      },
      "diagnosis": "Risk for Electrolyte Imbalance related to prolonged osmotic diuresis and shifts during correction of hyperglycemia / hyperosmolality.",
      "scientific": "Osmotic diuresis causes urinary loss of water and electrolytes. Potassium may shift during insulin therapy and correction, while hypernatremia may develop when water loss exceeds sodium loss.",
      "planning": {
        "goal": "Maintain electrolyte levels within prescribed targets and identify rhythm / neurologic complications early.",
        "outcomes": [
          "Electrolytes remain within the prescribed target or improve.",
          "No new potassium-related dysrhythmia occurs.",
          "Urine output and renal function are monitored during replacement."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess for weakness, palpitations, muscle symptoms, and new changes in condition.",
            "rationale": "Clinical cues may indicate electrolyte disturbance."
          },
          {
            "action": "Monitor I&O and report reduced urine output.",
            "rationale": "Renal perfusion and output influence safe electrolyte replacement."
          },
          {
            "action": "Observe cardiac rhythm when monitoring is available and report concerning changes.",
            "rationale": "Electrolyte shifts can affect cardiac conduction."
          }
        ],
        "dependent": [
          {
            "action": "Obtain ordered serial sodium, potassium, renal, and glucose results.",
            "rationale": "Laboratory trends guide safe correction."
          },
          {
            "action": "Administer potassium replacement only as prescribed and when urine output / labs support it.",
            "rationale": "Replacement must account for renal function and current serum potassium."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate electrolyte correction and ECG monitoring with the medical team.",
            "rationale": "Safe correction requires coordinated reassessment."
          },
          {
            "action": "Report severe sodium / potassium changes, seizure, or rhythm abnormalities promptly.",
            "rationale": "These may signal urgent complications."
          }
        ]
      },
      "evaluation": [
        "Electrolytes remain within prescribed targets.",
        "No new dysrhythmia or severe neurologic complication is observed."
      ],
      "source": "OREV Case 05 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4049. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "hhs-glucose",
      "title": "Risk for Unstable Blood Glucose Level",
      "subtitle": "Relative insulin deficiency and acute stress response",
      "priority": "Additional · Metabolic control",
      "assessment": {
        "subjective": [
          "Ask about diabetes history, medication use, acute illness, oral intake, and thirst / polyuria.",
          "Review medicine triggers and ability to access diabetes care."
        ],
        "objective": [
          "Trend serum glucose and monitor for dehydration / neurologic change.",
          "Review insulin needs, renal function, and possible precipitating illness."
        ]
      },
      "diagnosis": "Risk for Unstable Blood Glucose Level related to relative insulin deficiency, insulin resistance, and increased insulin demand during acute illness.",
      "scientific": "Residual insulin is insufficient to control glucose, while hepatic glucose production continues. Marked hyperglycemia causes glycosuria and osmotic diuresis.",
      "planning": {
        "goal": "Maintain glucose within the prescribed correction target while fluid and electrolyte status are stabilized.",
        "outcomes": [
          "Glucose trends improve without unrecognized hypoglycemia.",
          "The precipitating trigger is identified and managed."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Monitor glucose trends and observe for hyperglycemia / hypoglycemia.",
            "rationale": "Frequent checks detect changing glucose levels."
          },
          {
            "action": "Assess acute illness and medication history for possible triggers.",
            "rationale": "Treating triggers is part of HHS management."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed low-rate IV insulin and add dextrose-containing fluids as ordered when glucose falls.",
            "rationale": "Insulin treats persistent hyperglycemia; dextrose supports safe continuation as glucose falls."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate glucose management and trigger treatment with the diabetes / medical team.",
            "rationale": "Combined management addresses both metabolic derangement and its cause."
          }
        ]
      },
      "evaluation": [
        "Glucose improves toward the prescribed target without hypoglycemia.",
        "Underlying trigger is addressed."
      ],
      "source": "OREV Case 05 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4049. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "hhs-self-management",
      "title": "Ineffective Health Self-Management",
      "subtitle": "Additional / conditional diagnosis for diabetes care or hydration barriers",
      "priority": "Additional · Education / prevention",
      "assessment": {
        "subjective": [
          "Ask about diabetes regimen, fluid access / intake, medication use, and knowledge of illness warning signs.",
          "Explore barriers to follow-up, medication use, or maintaining fluid intake during illness."
        ],
        "objective": [
          "Assess ability to describe the medication plan and when to seek help.",
          "Review missed care, medication triggers, or inadequate fluid replacement when identified."
        ]
      },
      "diagnosis": "Ineffective Health Self-Management related to identified barriers in following the prescribed diabetes / hydration plan.",
      "scientific": "Relative insulin deficiency and prolonged inadequate fluid replacement can allow severe hyperglycemia and dehydration to progress. Education must address actual identified barriers.",
      "planning": {
        "goal": "Improve the patient's ability to follow the diabetes care and illness-response plan.",
        "outcomes": [
          "The patient explains the prescribed regimen and warning signs that require help.",
          "The patient identifies an achievable follow-up / hydration plan."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess understanding and barriers without assuming nonadherence.",
            "rationale": "Education is more effective when it targets actual barriers."
          },
          {
            "action": "Teach warning signs of persistent hyperglycemia, dehydration, and acute illness.",
            "rationale": "Early recognition may reduce delay in seeking care."
          }
        ],
        "dependent": [
          {
            "action": "Refer for diabetes education and individualized medication review as appropriate.",
            "rationale": "Specialist review supports safe long-term management."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate follow-up and support with the diabetes team and family / caregivers as appropriate.",
            "rationale": "Ongoing support helps maintain the management plan."
          }
        ]
      },
      "evaluation": [
        "The patient explains the prescribed regimen and when to seek help.",
        "Identified barriers and follow-up needs are addressed."
      ],
      "source": "OREV Case 05 concept map; Brunner & Suddarth, 15th ed., Ch. 46, pp. 4044–4049. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    }
  ],
  "ckd": [
    {
      "id": "ckd-fluid",
      "title": "Excess Fluid Volume",
      "subtitle": "Sodium and water retention from impaired renal regulation",
      "priority": "Priority 1 · Case-map priority",
      "assessment": {
        "subjective": [
          "Ask about swelling, rapid weight gain, dyspnea, orthopnea, and changes in urine output.",
          "Review fluid / sodium intake and adherence to the prescribed renal plan."
        ],
        "objective": [
          "Trend daily weight, BP, I&O, JVD, edema, lung sounds, and abdominal distention.",
          "Assess crackles, shortness of breath, and signs of pulmonary edema.",
          "Review renal function and electrolytes."
        ]
      },
      "diagnosis": "Excess Fluid Volume related to impaired renal sodium / water regulation, supported by actual edema, JVD, weight gain, crackles, or dyspnea when present.",
      "scientific": "Reduced filtration and impaired sodium / water regulation can cause extracellular volume expansion. Increased volume and venous pressure contribute to edema, hypertension, pulmonary congestion, and heart failure.",
      "planning": {
        "goal": "Reduce excess fluid and maintain adequate respiratory / circulatory status.",
        "outcomes": [
          "Weight, edema, and JVD trend toward the individualized goal.",
          "Respiratory status and BP remain stable or improve.",
          "I&O, renal function, and electrolytes are monitored."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Measure daily weight consistently and maintain accurate I&O.",
            "rationale": "Trends help detect fluid retention and evaluate treatment response."
          },
          {
            "action": "Assess BP, JVD, edema, lung sounds, and shortness of breath.",
            "rationale": "These findings reflect systemic and pulmonary congestion."
          },
          {
            "action": "Reinforce individualized fluid / sodium guidance.",
            "rationale": "Dietary adjustment supports volume management when matched to the patient's needs."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed diuretics and other volume / BP therapy; monitor response.",
            "rationale": "Prescribed treatment supports fluid removal and BP control."
          },
          {
            "action": "Review ordered renal function and electrolytes.",
            "rationale": "Renal impairment and diuresis can alter electrolyte and volume status."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the renal team / dietitian for individualized fluid, sodium, and renal diet goals.",
            "rationale": "Dietary and fluid needs depend on CKD stage, labs, and clinical status."
          },
          {
            "action": "Report worsening dyspnea, crackles, rapid weight gain, or reduced urine output.",
            "rationale": "These may indicate pulmonary edema or worsening renal / cardiac status."
          }
        ]
      },
      "evaluation": [
        "Weight and congestion findings improve or remain controlled.",
        "Respiratory status is stable.",
        "Renal function and electrolytes are monitored."
      ],
      "source": "OREV Case 06 concept map; Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "ckd-electrolyte",
      "title": "Risk for Electrolyte Imbalance",
      "subtitle": "Reduced potassium excretion and impaired acid / mineral handling",
      "priority": "Priority 2 · Case-map priority",
      "assessment": {
        "subjective": [
          "Ask about weakness, palpitations, muscle symptoms, and changes in activity.",
          "Review diet, prescribed medicines, supplements, and dialysis schedule when applicable."
        ],
        "objective": [
          "Trend potassium, bicarbonate / CO₂, calcium, phosphate, and renal function.",
          "Assess ECG for peaked T waves / conduction changes when indicated.",
          "Monitor for weakness, dysrhythmias, and neurologic changes."
        ]
      },
      "diagnosis": "Risk for Electrolyte Imbalance related to reduced renal excretion of potassium and phosphate and impaired acid handling.",
      "scientific": "Declining filtration reduces potassium and phosphate clearance. Acid retention and altered calcium / active vitamin D balance add to electrolyte and mineral-bone disturbances; severe hyperkalemia may cause dysrhythmia or arrest.",
      "planning": {
        "goal": "Maintain electrolyte balance and detect potentially life-threatening changes promptly.",
        "outcomes": [
          "Electrolytes and acid-base findings remain within prescribed targets.",
          "No new ECG changes or dysrhythmias occur.",
          "Renal function and medication / dietary contributors are reviewed."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess for weakness, palpitations, paresthesia, and changes in muscle function.",
            "rationale": "Symptoms can indicate clinically important electrolyte abnormalities."
          },
          {
            "action": "Review medication, supplement, and dietary history for potassium sources with the care team.",
            "rationale": "Medication and dietary load can affect potassium levels when renal excretion is reduced."
          },
          {
            "action": "Observe for changes in pulse / rhythm and report concerning findings.",
            "rationale": "Severe potassium disturbance can cause fatal rhythm changes."
          }
        ],
        "dependent": [
          {
            "action": "Obtain ordered electrolytes, renal function, and ECG monitoring.",
            "rationale": "Serial data identify changes and help guide treatment."
          },
          {
            "action": "Administer prescribed potassium-lowering therapy, phosphate binders, or bicarbonate as ordered.",
            "rationale": "Therapy targets the specific electrolyte or acid-base problem."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate renal diet / medication review and dialysis assessment when indicated.",
            "rationale": "Management depends on CKD stage, lab findings, and treatment response."
          },
          {
            "action": "Escalate severe hyperkalemia, ECG changes, or symptomatic acidosis promptly.",
            "rationale": "These may require urgent treatment or dialysis."
          }
        ]
      },
      "evaluation": [
        "Electrolytes and bicarbonate remain within the prescribed target.",
        "No new dysrhythmia or related complication occurs."
      ],
      "source": "OREV Case 06 concept map; Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "ckd-activity",
      "title": "Decreased Activity Tolerance",
      "subtitle": "Reduced oxygen delivery from renal anemia",
      "priority": "Priority 3 · Case-map priority",
      "assessment": {
        "subjective": [
          "Ask about fatigue, weakness, reduced stamina, dyspnea, or angina with activity.",
          "Ask how usual daily activities have changed."
        ],
        "objective": [
          "Assess response to activity, HR, BP, respiratory effort, and recovery time.",
          "Review CBC / Hgb / Hct and iron studies.",
          "Observe for pallor, weakness, and reduced endurance."
        ]
      },
      "diagnosis": "Decreased Activity Tolerance related to reduced oxygen-carrying capacity associated with renal anemia, supported by fatigue, weakness, or activity-related symptoms when present.",
      "scientific": "Damaged kidneys produce less erythropoietin, reducing bone-marrow stimulation and RBC production. Lower hemoglobin decreases oxygen-carrying capacity and can limit activity.",
      "planning": {
        "goal": "Improve tolerance of necessary activity while balancing activity and rest.",
        "outcomes": [
          "The patient completes essential activity with less fatigue or dyspnea.",
          "Recovery after activity improves.",
          "Anemia monitoring and prescribed treatment are followed."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess baseline function and response to activity, including symptoms and recovery time.",
            "rationale": "Individualized assessment prevents excessive exertion and tracks change."
          },
          {
            "action": "Cluster care and alternate activity with rest periods.",
            "rationale": "Pacing reduces fatigue while maintaining function."
          },
          {
            "action": "Teach energy-conservation techniques for daily activities.",
            "rationale": "Energy conservation helps the patient complete necessary tasks."
          }
        ],
        "dependent": [
          {
            "action": "Administer prescribed ESA / iron therapy and monitor relevant CBC / iron results.",
            "rationale": "Treatment supports erythropoiesis when indicated."
          },
          {
            "action": "Provide assistance with activity according to tolerance and current clinical status.",
            "rationale": "Support reduces excessive oxygen demand during symptomatic anemia."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with the renal team / dietitian regarding anemia treatment and nutrition.",
            "rationale": "Anemia may involve reduced EPO, iron deficiency, nutrition, and other contributing causes."
          },
          {
            "action": "Refer to rehabilitation / therapy when indicated for individualized activity progression.",
            "rationale": "Graded activity supports safe function and endurance."
          }
        ]
      },
      "evaluation": [
        "The patient performs essential activities with reduced fatigue.",
        "Rest periods and energy-conservation strategies are used effectively.",
        "CBC / iron response is monitored."
      ],
      "source": "OREV Case 06 concept map; Brunner & Suddarth, 15th ed., Ch. 48, pp. 4144–4150. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    }
  ],
  "tbi": [
    {
      "id": "tbi-gas",
      "title": "Impaired Gas Exchange",
      "subtitle": "ARDS-related alveolar-capillary injury and refractory hypoxemia",
      "priority": "Priority 1 · Case-map priority",
      "assessment": {
        "subjective": [
          "Ask about dyspnea or air hunger when the patient is able to communicate.",
          "Obtain family / caregiver input about baseline respiratory status when relevant."
        ],
        "objective": [
          "Assess RR, work of breathing, SpO₂, ABG, breath sounds, and ventilator response.",
          "Observe for tachypnea, crackles, retractions, cyanosis, or hypoxemia despite oxygen.",
          "Review chest X-ray and PaO₂ / FiO₂ trend."
        ]
      },
      "diagnosis": "Impaired Gas Exchange related to alveolar-capillary membrane injury, edema, surfactant dysfunction, and V/Q mismatch, supported by actual hypoxemia / respiratory findings.",
      "scientific": "Inflammatory injury increases alveolar-capillary permeability, allowing fluid and inflammatory material into the lung. Surfactant dysfunction and alveolar collapse reduce compliance and create V/Q mismatch and shunt, causing severe hypoxemia.",
      "planning": {
        "goal": "Maintain oxygenation and support ventilation while limiting further secondary brain injury.",
        "outcomes": [
          "SpO₂ / ABG oxygenation remains within the prescribed critical-care target.",
          "Work of breathing and ventilator synchrony are supported.",
          "No unrecognized worsening of refractory hypoxemia occurs."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess respiratory pattern, breath sounds, SpO₂, and work of breathing continuously / at the frequency indicated by acuity.",
            "rationale": "Frequent assessment detects worsening gas exchange."
          },
          {
            "action": "Maintain airway / ventilator safety and observe for disconnection, obstruction, or secretion burden.",
            "rationale": "Equipment and airway problems can rapidly worsen oxygenation."
          },
          {
            "action": "Monitor neurologic status alongside oxygenation.",
            "rationale": "Hypoxemia can further reduce cerebral oxygen delivery and worsen secondary brain injury."
          }
        ],
        "dependent": [
          {
            "action": "Implement prescribed oxygenation / ventilation support, including PEEP and intubation / ventilation when indicated.",
            "rationale": "Positive pressure and mechanical ventilation support oxygenation when respiratory failure develops."
          },
          {
            "action": "Obtain ordered ABGs, chest imaging, and other oxygenation studies.",
            "rationale": "Trends guide assessment of gas exchange and treatment response."
          }
        ],
        "collaborative": [
          {
            "action": "Coordinate with respiratory therapy and critical-care team for ventilator adjustment and response assessment.",
            "rationale": "ARDS management requires coordinated respiratory support."
          },
          {
            "action": "Implement prone positioning and selected sedation / analgesia ± paralysis only when prescribed / indicated.",
            "rationale": "These are selected supportive measures for severe hypoxemia or ventilator synchrony, not universal interventions."
          }
        ]
      },
      "evaluation": [
        "Oxygenation trends remain within prescribed targets or improve.",
        "Respiratory support is effective and no avoidable airway complication occurs.",
        "Neurologic and oxygenation trends are reviewed together."
      ],
      "source": "OREV Case 07 concept map; Brunner & Suddarth, 15th ed., Ch. 19, pp. 1639–1643. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "tbi-cerebral",
      "title": "Risk for Ineffective Cerebral Tissue Perfusion",
      "subtitle": "Raised ICP and / or systemic hypotension can reduce CPP",
      "priority": "Priority 2 · Case-map priority",
      "assessment": {
        "subjective": [
          "Ask about worsening headache, nausea, visual changes, or new confusion when the patient can communicate.",
          "Obtain baseline neurologic status from available history / family."
        ],
        "objective": [
          "Trend GCS / LOC, pupil response, motor response, and response to commands.",
          "Monitor ICP / CPP when devices are indicated and present.",
          "Assess BP, oxygenation, temperature, and other factors that can reduce cerebral perfusion."
        ]
      },
      "diagnosis": "Risk for Ineffective Cerebral Tissue Perfusion related to increased ICP and / or systemic hypotension that may reduce cerebral perfusion pressure.",
      "scientific": "The rigid cranial vault contains brain tissue, blood, and CSF. When compensatory displacement is exhausted, additional volume raises ICP. Increased ICP and / or systemic hypotension reduce CPP and cerebral blood flow, limiting oxygen and glucose delivery.",
      "planning": {
        "goal": "Preserve cerebral perfusion and detect secondary neurologic deterioration early.",
        "outcomes": [
          "GCS, pupils, and motor response remain stable or improve from baseline.",
          "CPP / ICP and BP remain within prescribed targets when monitored.",
          "No new sign of progressive neurologic deterioration is missed."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Perform serial neurologic checks and immediately compare with prior findings.",
            "rationale": "Trends may reveal deterioration before other signs become obvious."
          },
          {
            "action": "Maintain head / neck alignment and HOB positioning according to the prescribed neurocritical-care plan.",
            "rationale": "Neutral alignment and prescribed positioning support venous drainage."
          },
          {
            "action": "Avoid unnecessary stimulation and observe for Valsalva / straining when possible.",
            "rationale": "Increased intrathoracic pressure and stimulation can affect ICP."
          }
        ],
        "dependent": [
          {
            "action": "Maintain prescribed ICP / CPP monitoring and assist with CSF drainage when an indicated device is present.",
            "rationale": "Monitoring and drainage can help evaluate / manage intracranial pressure."
          },
          {
            "action": "Administer prescribed osmotic therapy (mannitol or hypertonic saline) and monitor serum osmolality / electrolytes / urine output.",
            "rationale": "Osmotic therapy draws water from brain tissue and requires close monitoring."
          }
        ],
        "collaborative": [
          {
            "action": "Report a decline in GCS, new pupil change, abnormal motor response, seizure, or rising ICP promptly.",
            "rationale": "These findings may signal worsening intracranial pressure and threatened perfusion."
          },
          {
            "action": "Coordinate with neurosurgery / critical care to maintain systemic BP and oxygenation targets.",
            "rationale": "Cerebral perfusion depends on both intracranial pressure and systemic hemodynamics."
          }
        ]
      },
      "evaluation": [
        "Neurologic findings remain stable or improve.",
        "Prescribed ICP / CPP and systemic perfusion targets are maintained.",
        "No unrecognized progression to herniation occurs."
      ],
      "source": "OREV Case 07 concept map; Brunner & Suddarth, 15th ed., Ch. 63, pp. 5436–5438. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    },
    {
      "id": "tbi-shock",
      "title": "Risk for Shock",
      "subtitle": "Severe trauma, hemorrhage, infection, or sepsis may cause hypoperfusion",
      "priority": "Priority 3 · Case-map priority",
      "assessment": {
        "subjective": [
          "Ask about weakness, dizziness, thirst, and symptoms related to blood loss / infection when the patient can communicate.",
          "Review trauma mechanism, known blood loss, and recent clinical changes."
        ],
        "objective": [
          "Trend BP, HR, temperature, perfusion, lactate, urine output, and mental status.",
          "Assess for bleeding, cool / mottled skin, delayed capillary refill, and reduced urine output.",
          "Review CBC / coagulation, renal function, and hemodynamic status."
        ]
      },
      "diagnosis": "Risk for Shock related to severe trauma, hemorrhage, infection / sepsis, or another systemic insult that may impair tissue perfusion. If shock is already established, use an appropriate problem-focused diagnosis rather than a risk diagnosis.",
      "scientific": "Major trauma, blood loss, infection, or sepsis can impair systemic perfusion. Persistent hypoperfusion reduces oxygen delivery at tissue and cellular levels and may contribute to cellular injury and multi-organ dysfunction.",
      "planning": {
        "goal": "Maintain systemic perfusion and recognize early deterioration.",
        "outcomes": [
          "BP, HR, mentation, skin perfusion, and urine output remain stable or improve.",
          "Lactate / perfusion trends are monitored and addressed.",
          "No delay occurs in escalation for suspected shock."
        ]
      },
      "interventions": {
        "independent": [
          {
            "action": "Assess vital signs, mental status, peripheral perfusion, bleeding, and urine output at the frequency indicated by acuity.",
            "rationale": "Trends help identify developing circulatory compromise."
          },
          {
            "action": "Monitor for changes in skin temperature / color, capillary refill, and level of consciousness.",
            "rationale": "These may reflect reduced tissue perfusion."
          },
          {
            "action": "Maintain accurate I&O and report falling urine output.",
            "rationale": "Oliguria can be an early sign of reduced renal perfusion."
          }
        ],
        "dependent": [
          {
            "action": "Obtain ordered lactate, CBC / coagulation, renal function, and hemodynamic studies.",
            "rationale": "These results help evaluate tissue oxygen delivery, blood loss, and organ effects."
          },
          {
            "action": "Administer prescribed fluids / vasoactive support and treat the identified cause as ordered.",
            "rationale": "Support is directed at the initiating problem and systemic perfusion."
          }
        ],
        "collaborative": [
          {
            "action": "Escalate suspected hemorrhage, sepsis, worsening hypotension, or persistent hypoperfusion immediately.",
            "rationale": "Shock and MODS require prompt coordinated treatment."
          },
          {
            "action": "Coordinate with trauma / critical-care teams for source control, organ support, and serial reassessment.",
            "rationale": "The underlying insult and organ dysfunction must be managed together."
          }
        ]
      },
      "evaluation": [
        "Perfusion indicators remain stable or improve.",
        "The initiating cause is identified and addressed.",
        "No unrecognized progression to shock / MODS occurs."
      ],
      "source": "OREV Case 07 concept map; Brunner & Suddarth, 15th ed., Ch. 11, pp. 939–941. NANDA-I label as cited in Doenges et al., Nurse’s Pocket Guide, 16th ed."
    }
  ]
};
