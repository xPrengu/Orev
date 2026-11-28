const I = (action, rationale) => ({ action, rationale });

const MI_PLANS = [
  {
    id: 'mi-acute-pain',
    title: 'Acute pain',
    subtitle: 'Ischemic chest pain / discomfort',
    priority: 'Core MI problem',
    assessment: {
      subjective: [
        'Ask the patient to describe chest discomfort: location, intensity, radiation, duration, onset, and what makes it better or worse.',
        'Ask about associated nausea, diaphoresis, dyspnea, palpitations, or unusual fatigue.',
        'Ask whether the discomfort is new, recurrent, or different from previous episodes.'
      ],
      objective: [
        'Observe facial expression, restlessness, diaphoresis, and respiratory effort.',
        'Trend heart rate, respiratory rate, blood pressure, rhythm, and oxygen saturation.',
        'Review the 12-lead ECG and prescribed cardiac biomarker results.'
      ]
    },
    diagnosis: 'Acute pain associated with increased myocardial oxygen demand and decreased myocardial oxygen supply.',
    scientific: 'Reduced coronary blood flow creates an oxygen supply–demand imbalance in the myocardium. Ischemic tissue produces chest discomfort and activates the sympathetic response, which can raise heart rate, respiratory rate, and blood pressure. Relieving pain helps reduce cardiac workload and myocardial oxygen demand.',
    planning: {
      goal: 'Relief of chest pain / discomfort and associated ischemic symptoms.',
      outcomes: [
        'The patient reports decreasing or absent chest discomfort.',
        'The patient appears more comfortable and has reduced diaphoresis or restlessness.',
        'Heart rate, respiratory rate, and blood pressure move toward the patient’s pre-discomfort baseline.',
        'ECG and other indicators are reviewed for evidence of ongoing ischemia.'
      ]
    },
    interventions: {
      independent: [
        I('Assess and document the characteristics of chest discomfort and associated symptoms; reassess after each intervention.', 'A consistent symptom assessment helps determine the pattern, severity, and response to treatment.'),
        I('Monitor vital signs and observe for dyspnea, diaphoresis, restlessness, or new symptoms.', 'Pain and ischemia can increase sympathetic activity and alter heart rate, respiratory rate, and blood pressure.'),
        I('Promote physical rest and a comfortable position, commonly with the head of the bed elevated if tolerated.', 'Rest lowers myocardial oxygen consumption; an elevated head and torso may improve lung expansion and reduce venous return.'),
        I('Provide a calm, reassuring environment and explain actions before carrying them out.', 'Reducing fear and anxiety can lessen sympathetic stimulation and cardiac workload.')
      ],
      dependent: [
        I('Administer prescribed anti-ischemic and analgesic medications; monitor the patient’s response and adverse effects.', 'Prescribed therapy is used to reduce ischemia, pain, or myocardial workload. Monitor blood pressure, heart rate, respiratory status, and other medication-specific effects.'),
        I('Administer supplemental oxygen only as prescribed or indicated by the patient’s oxygenation status and local protocol.', 'Oxygen is used to correct hypoxemia; the need and response should be assessed rather than assuming every patient requires it.')
      ],
      collaborative: [
        I('Obtain or assist with a 12-lead ECG and promptly communicate persistent, recurrent, or changing symptoms and concerning ECG findings.', 'ECG findings during symptoms can help identify ongoing ischemia and guide timely medical management.'),
        I('Coordinate with the provider and cardiac team to evaluate response to therapy and the need for further treatment.', 'ACS care requires collaboration and adjustment of treatment according to the patient’s clinical response.')
      ]
    },
    evaluation: [
      'Chest discomfort is relieved or reduced and does not recur during the evaluation period.',
      'The patient appears comfortable and has fewer associated ischemic symptoms.',
      'Vital signs trend toward the patient’s baseline and there is no evidence of worsening ischemia.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 23, pp. 2055–2057; nursing diagnosis list and care of the patient with ACS.'
  },
  {
    id: 'mi-cardiac-function',
    title: 'Risk for impaired cardiac function',
    subtitle: 'Associated with reduced coronary blood flow',
    priority: 'Core MI care plan',
    assessment: {
      subjective: [
        'Ask about chest discomfort, dyspnea, palpitations, fatigue, nausea, and any change in symptoms.',
        'Clarify the time of onset, duration, radiation, intensity, and relieving or aggravating factors.'
      ],
      objective: [
        'Monitor blood pressure, heart rate, rhythm, oxygenation, and changes on ECG.',
        'Assess mentation, urine output, skin color and temperature, peripheral pulses, and capillary refill.',
        'Review cardiac biomarkers and other ordered investigations; compare trends rather than relying on a single value.'
      ]
    },
    diagnosis: 'Risk for impaired cardiac function associated with reduced coronary blood flow.',
    scientific: 'Reduced coronary blood flow deprives myocardium of oxygen. Infarction can decrease myocardial contractility and ventricular compliance and may cause arrhythmias. These changes can reduce cardiac output, blood pressure, and perfusion to vital organs.',
    planning: {
      goal: 'Relief of chest pain / discomfort while maintaining effective cardiac function and identifying deterioration early.',
      outcomes: [
        'The patient reports relief of chest discomfort and appears comfortable.',
        'ECG, heart rate, rhythm, and blood pressure remain stable or improve.',
        'Mentation, urine output, skin color and temperature, and peripheral perfusion remain adequate.',
        'No new signs of a major cardiac complication are observed.'
      ]
    },
    interventions: {
      independent: [
        I('Assess, document, and report changes in chest discomfort and associated symptoms.', 'Symptom trends help identify ongoing ischemia and provide a basis for comparison after treatment.'),
        I('Observe for hypotension, tachycardia, dysrhythmias, changes in level of consciousness, reduced urine output, cool or cyanotic skin, and weaker peripheral pulses.', 'These changes may indicate reduced cardiac output and impaired organ perfusion.'),
        I('Promote prescribed physical rest during the initial phase and avoid unnecessary exertion while the patient is symptomatic or unstable.', 'Rest reduces myocardial oxygen consumption.')
      ],
      dependent: [
        I('Administer prescribed oxygen and medication therapy; monitor therapeutic response and adverse effects.', 'Oxygen may increase available oxygen when hypoxemia is present; prescribed medication therapy is used to preserve myocardial tissue and manage the coronary event.')
      ],
      collaborative: [
        I('Obtain or assist with ECG recordings during symptoms as ordered and promptly report significant changes.', 'ECG changes can help identify continuing ischemia or rhythm disturbances.'),
        I('Collaborate with the provider and cardiac team regarding persistent symptoms, abnormal hemodynamics, or evidence of worsening perfusion.', 'Early team response is needed when cardiac function or perfusion deteriorates.')
      ]
    },
    evaluation: [
      'Chest discomfort is relieved and no new ischemic symptoms are reported.',
      'ECG, heart rate and rhythm, and blood pressure are stable or improving.',
      'Mentation remains at baseline; urine output and peripheral perfusion are adequate.',
      'No adverse effects from prescribed medications are observed.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 23, Chart 23-9, pp. 2057–2058.'
  },
  {
    id: 'mi-peripheral-perfusion',
    title: 'Impaired peripheral tissue perfusion',
    subtitle: 'Associated with impaired cardiac output',
    priority: 'Perfusion-focused plan',
    assessment: {
      subjective: [
        'Ask about dizziness, weakness, unusual fatigue, cold extremities, or reduced ability to tolerate activity.',
        'Ask the patient or family about changes in alertness or usual behavior.'
      ],
      objective: [
        'Assess for hypotension, tachycardia or other arrhythmia, and activity intolerance.',
        'Assess mentation, urine output, skin temperature and color, peripheral pulses, and capillary refill.',
        'Note reduced urine output (the textbook care plan identifies less than 0.5 mL/kg/h as concerning).'
      ]
    },
    diagnosis: 'Impaired peripheral tissue perfusion associated with impaired cardiac output from left ventricular dysfunction.',
    scientific: 'When the left ventricle cannot pump effectively, cardiac output and forward blood flow decrease. Vital organs and peripheral tissues receive less oxygenated blood. The kidneys may produce less urine, while the skin can become cool, moist, or cyanotic and mental status may change.',
    planning: {
      goal: 'Maintenance or attainment of adequate tissue perfusion.',
      outcomes: [
        'Blood pressure remains within the patient’s expected range.',
        'The patient remains alert and oriented without new cognitive or behavioral changes.',
        'Urine output is maintained above 0.5 mL/kg/h when appropriate to the patient’s condition.',
        'Extremities remain warm and dry with expected color, pulses, and capillary refill.'
      ]
    },
    interventions: {
      independent: [
        I('Initially and at the frequency indicated by the patient’s condition, assess blood pressure, heart rate, rhythm, activity tolerance, mentation, urine output, skin, pulses, and capillary refill.', 'These findings help identify a low cardiac output state and changes in peripheral perfusion.'),
        I('Compare findings with the patient’s baseline and trend changes over time.', 'Trends can reveal worsening perfusion earlier than an isolated measurement.'),
        I('Cluster care and promote rest while the patient is symptomatic or hemodynamically unstable.', 'Reducing exertion can lower myocardial oxygen demand while perfusion is compromised.')
      ],
      dependent: [
        I('Administer prescribed therapies and monitor the response, including any changes in blood pressure, rhythm, urine output, and peripheral perfusion.', 'Treatment is directed at the cause of reduced cardiac output; the response and adverse effects must be monitored.')
      ],
      collaborative: [
        I('Promptly report hypotension, new dysrhythmia, altered mentation, falling urine output, cool or cyanotic extremities, weak pulses, or prolonged capillary refill.', 'These findings may indicate deterioration in cardiac output and require timely medical evaluation.'),
        I('Collaborate with the cardiac team to monitor hemodynamic status and manage complications of left ventricular dysfunction.', 'Perfusion problems may occur with heart failure, arrhythmias, or cardiogenic shock.')
      ]
    },
    evaluation: [
      'Blood pressure remains within the patient’s expected range and rhythm is stable or at baseline.',
      'The patient remains alert and oriented.',
      'Urine output is adequate for the patient’s condition.',
      'Extremities are warm and dry with expected color and peripheral pulses.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 23, Chart 23-9, pp. 2059–2060.'
  },
  {
    id: 'mi-anxiety',
    title: 'Anxiety',
    subtitle: 'Associated with the cardiac event',
    priority: 'Psychosocial support',
    assessment: {
      subjective: [
        'Ask the patient and family to describe their fears, concerns, and understanding of the cardiac event.',
        'Ask about coping strategies and sources of support.'
      ],
      objective: [
        'Observe restlessness, difficulty resting, rapid breathing, or other signs of distress.',
        'Assess the anxiety level of both the patient and family and note how the family’s distress affects the patient.',
        'Identify requests for spiritual, social, or other support.'
      ]
    },
    diagnosis: 'Anxiety associated with the cardiac event.',
    scientific: 'A sudden cardiac event, pain, hospitalization, fear of death, changes in daily activities, and uncertainty can increase anxiety. Anxiety and fear can increase sympathetic stimulation and myocardial oxygen consumption, adding workload to an already stressed heart.',
    planning: {
      goal: 'Reduction of anxiety in the patient and family.',
      outcomes: [
        'The patient reports reduced anxiety and discusses fears or concerns.',
        'The patient and family appear calmer and identify helpful support strategies.',
        'The patient is able to rest and participate in a progressive rehabilitation plan when clinically appropriate.'
      ]
    },
    interventions: {
      independent: [
        I('Assess and document the patient’s and family’s anxiety level and coping mechanisms.', 'Assessment identifies psychological needs and helps guide appropriate support.'),
        I('Remain calm, provide brief and clear explanations, and encourage the patient and family to discuss fears and questions.', 'Supportive communication can reduce fear and improve understanding during an acute event.'),
        I('Encourage participation in appropriate stress-reduction techniques as the patient stabilizes.', 'Reducing anxiety may decrease sympathetic stress and cardiac workload.')
      ],
      dependent: [
        I('Arrange or facilitate prescribed referrals for spiritual counseling or social services when indicated by the patient’s needs and preferences.', 'Some patients benefit from spiritual support or assistance with social and practical concerns.')
      ],
      collaborative: [
        I('Include family members in explanations and support when appropriate and desired by the patient.', 'Family anxiety can influence the patient’s anxiety, so support may be needed for both.'),
        I('Collaborate with social services, spiritual care, or other support professionals according to the patient’s needs.', 'The causes of anxiety can include illness, hospitalization, role changes, and financial or family concerns.')
      ]
    },
    evaluation: [
      'The patient reports less anxiety and can discuss fears or concerns.',
      'The patient and family appear less anxious and identify support resources.',
      'The patient is able to rest and participate in rehabilitation when appropriate.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 23, Chart 23-9, pp. 2060–2061.'
  }
];

const COPD_PLANS = [
  {
    id: 'copd-gas-exchange',
    title: 'Impaired gas exchange',
    subtitle: 'Associated with ventilation–perfusion inequality',
    priority: 'Oxygenation',
    assessment: {
      subjective: [
        'Ask about shortness of breath at rest and with activity, fatigue, sleep changes, and difficulty speaking because of dyspnea.',
        'Ask whether breathing symptoms or sputum have worsened compared with the patient’s usual baseline.'
      ],
      objective: [
        'Assess respiratory rate, pattern, work of breathing, accessory muscle use, breath sounds, and oxygen saturation.',
        'Review ABG findings, including PaO₂, PaCO₂, and pH, when available.',
        'Observe for restlessness, anxiety, somnolence, cyanosis, or tachycardia.'
      ]
    },
    diagnosis: 'Impaired gas exchange associated with ventilation–perfusion inequality.',
    scientific: 'COPD causes uneven ventilation because narrowed or obstructed airways limit airflow to some alveoli. Areas with reduced ventilation continue to receive blood flow, creating ventilation–perfusion inequality. Oxygen transfer falls and carbon dioxide elimination may become impaired.',
    planning: {
      goal: 'Improvement in gas exchange.',
      outcomes: [
        'The patient reports decreased dyspnea.',
        'The patient demonstrates improved mentation and reduced signs of respiratory distress.',
        'Oxygen saturation and ABG findings improve or remain within the prescribed / expected range.',
        'The patient demonstrates correct use of prescribed inhaler or nebulizer equipment and oxygen equipment when indicated.'
      ]
    },
    interventions: {
      independent: [
        I('Monitor respiratory rate, pattern, effort, breath sounds, dyspnea, mentation, and oxygen saturation trends.', 'Assessment helps detect worsening hypoxemia, ineffective ventilation, or fatigue.'),
        I('Review ABG results when available and promptly report worsening hypoxemia, rising PaCO₂, or falling pH.', 'ABGs identify oxygenation, ventilation, and acid–base changes that pulse oximetry cannot measure.'),
        I('Teach and encourage diaphragmatic breathing and pursed-lip breathing as tolerated.', 'Controlled breathing can improve expiratory time, reduce air trapping, and help the patient breathe more efficiently.'),
        I('Check and reinforce correct technique for the prescribed inhaler or nebulizer device.', 'Correct technique improves medication delivery and treatment effectiveness.')
      ],
      dependent: [
        I('Administer prescribed bronchodilators and observe for therapeutic effects and adverse effects such as tachycardia or arrhythmias.', 'Bronchodilators dilate the airways; dose and schedule are adjusted according to clinical response.'),
        I('Administer and titrate prescribed oxygen according to the ordered target and clinical protocol; monitor its effect.', 'Oxygen corrects hypoxemia, but the amount and effect require careful monitoring in COPD.')
      ],
      collaborative: [
        I('Coordinate with the respiratory therapist and provider for worsening ABGs, oxygenation, mental status, or respiratory effort.', 'Changes may require reassessment of treatment and respiratory support.'),
        I('Arrange respiratory-therapy instruction and pulmonary rehabilitation support when appropriate.', 'Education and supervised conditioning help the patient use breathing strategies and improve functional capacity.')
      ]
    },
    evaluation: [
      'Dyspnea decreases and mentation remains normal or returns to baseline.',
      'Respiratory effort and expiratory flow improve.',
      'Oxygen saturation and ABG results show improved or adequate gas exchange.',
      'The patient demonstrates correct inhaler / nebulizer and oxygen-equipment technique.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 20, Chart 20-4, pp. 1751–1753.'
  },
  {
    id: 'copd-airway-clearance',
    title: 'Impaired airway clearance',
    subtitle: 'Associated with bronchoconstriction, increased mucus, and ineffective cough',
    priority: 'Airway clearance',
    assessment: {
      subjective: [
        'Ask about cough effectiveness, difficulty bringing up sputum, chest congestion, and changes in sputum amount or character.',
        'Ask about exposure to smoke, aerosols, fumes, and temperature extremes.'
      ],
      objective: [
        'Assess cough strength, sputum amount and character, wheezing, breath sounds, respiratory effort, and oxygenation.',
        'Observe for retained secretions, increasing dyspnea, or signs of respiratory infection.',
        'Review hydration status and conditions that may limit fluid intake, including heart failure.'
      ]
    },
    diagnosis: 'Impaired airway clearance associated with bronchoconstriction, increased mucus production, ineffective cough, bronchopulmonary infection, and other complications.',
    scientific: 'Bronchoconstriction narrows the small bronchi. Increased mucus production and reduced mucociliary action further obstruct airflow. When cough is ineffective, secretions remain in the airways and can impair airflow and gas exchange.',
    planning: {
      goal: 'Achievement of airway clearance.',
      outcomes: [
        'The patient demonstrates an effective cough and can expectorate secretions.',
        'Sputum is easier to mobilize and breath sounds / wheezing improve.',
        'Dyspnea and respiratory effort decrease.',
        'The patient describes early signs of infection that should be reported.'
      ]
    },
    interventions: {
      independent: [
        I('Assess the amount and character of sputum and the patient’s ability to expectorate it.', 'Changes in secretions can indicate worsening airway obstruction or infection.'),
        I('Encourage adequate hydration when not contraindicated; check for fluid restrictions or signs of heart failure.', 'Systemic hydration helps keep secretions moist and easier to expectorate; fluids require caution when right- or left-sided heart failure is present.'),
        I('Teach and encourage diaphragmatic breathing and effective coughing techniques.', 'These techniques help improve ventilation and mobilize secretions without causing excessive breathlessness or fatigue.'),
        I('Teach avoidance of bronchial irritants such as cigarette smoke, aerosols, fumes, and extremes of temperature.', 'Irritants can cause bronchoconstriction and increased mucus production, worsening airway clearance.'),
        I('Teach early signs of infection to report, including increased sputum production or a change in respiratory symptoms.', 'Respiratory infections can cause serious disturbances in a patient with COPD.')
      ],
      dependent: [
        I('Administer prescribed bronchodilator therapy and assess its effect on wheezing, airflow, and secretion mobilization.', 'Bronchodilation can improve airway caliber and airflow.'),
        I('Assist with prescribed inhaler or nebulizer treatments; provide postural drainage, percussion, or vibration only when ordered / indicated.', 'Inhaled medication delivers treatment to the airway; postural drainage and related techniques use gravity and mobilization to help clear secretions.')
      ],
      collaborative: [
        I('Coordinate with respiratory therapy for device technique, airway-clearance methods, and evaluation of treatment response.', 'Correct equipment use improves therapy delivery and airway clearance.'),
        I('Report suspected infection, increased secretion burden, or worsening respiratory status to the provider.', 'Early evaluation is important because an infection can cause severe deterioration in COPD.')
      ]
    },
    evaluation: [
      'The patient demonstrates an effective cough and expectorates secretions.',
      'Breath sounds, wheezing, dyspnea, and respiratory effort improve.',
      'Secretions are easier to mobilize and there are no new signs of infection.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 20, Chart 20-4, pp. 1753–1755.'
  },
  {
    id: 'copd-regimen',
    title: 'Impaired ability to manage regimen',
    subtitle: 'Associated with fatigue from increased work of breathing and insufficient ventilation / oxygenation',
    priority: 'Self-management',
    assessment: {
      subjective: [
        'Ask which daily activities are difficult because of dyspnea or fatigue.',
        'Ask the patient to describe inhaler, oxygen, breathing-technique, and airway-clearance routines.'
      ],
      objective: [
        'Observe ability to coordinate breathing with movement and self-care.',
        'Assess energy conservation, use of rest periods, and correct performance of prescribed self-management techniques.'
      ]
    },
    diagnosis: 'Impaired ability to manage regimen associated with fatigue secondary to increased work of breathing and insufficient ventilation and oxygenation.',
    scientific: 'Increased work of breathing and insufficient ventilation or oxygenation can cause fatigue. Fatigue can make it difficult to perform self-care and follow the respiratory management routine, leading to increased dependence.',
    planning: {
      goal: 'Independence in health-management activities.',
      outcomes: [
        'The patient coordinates breathing with activities such as walking and bending.',
        'The patient paces activities and alternates activity with rest periods.',
        'The patient describes energy-conservation measures and performs appropriate self-care.',
        'The patient demonstrates prescribed airway-clearance or breathing techniques.'
      ]
    },
    interventions: {
      independent: [
        I('Teach the patient to coordinate diaphragmatic breathing with activities such as walking and bending.', 'Coordinating breathing with movement can reduce excessive fatigue and dyspnea during activity.'),
        I('Encourage gradual participation in bathing, dressing, walking, and other self-care within tolerance.', 'As the condition improves, graded self-care helps prevent unnecessary dependence.'),
        I('Discuss energy-conservation measures and alternating activity with rest.', 'Pacing allows the patient to perform activities without excessive respiratory distress.'),
        I('Teach prescribed postural drainage and breathing techniques when part of the patient’s plan.', 'Correct technique supports airway clearance and self-management at home.')
      ],
      dependent: [
        I('Reinforce the prescribed inhaler, nebulizer, and oxygen routine and assess the patient’s ability to use equipment correctly.', 'The patient needs to understand the prescribed therapies and use them as intended.')
      ],
      collaborative: [
        I('Coordinate with respiratory therapy, physical therapy, or pulmonary rehabilitation for individualized self-management and activity instruction.', 'The rehabilitation plan should match the patient’s baseline function and capabilities.'),
        I('Involve the patient and support person in discharge teaching and demonstration of the home routine.', 'Participation prepares the patient to manage the regimen after discharge.')
      ]
    },
    evaluation: [
      'The patient uses controlled breathing while bathing, bending, walking, and performing self-care.',
      'Activities are paced and alternated with rest to reduce fatigue and dyspnea.',
      'The patient explains energy-conservation strategies and performs the prescribed routine.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 20, nursing process, pp. 1756–1757.'
  },
  {
    id: 'copd-activity',
    title: 'Activity intolerance',
    subtitle: 'Due to fatigue, hypoxemia, and impaired breathing',
    priority: 'Functional tolerance',
    assessment: {
      subjective: [
        'Ask which activities cause dyspnea or fatigue and how quickly the patient recovers with rest.',
        'Ask about usual activity level and changes from baseline.'
      ],
      objective: [
        'Assess baseline functional status and respiratory response to activity.',
        'Observe dyspnea, respiratory effort, oxygen saturation, and need for recovery periods during activity.',
        'Review whether oxygen is prescribed for exertion.'
      ]
    },
    diagnosis: 'Activity intolerance due to fatigue, hypoxemia, and impaired breathing.',
    scientific: 'Airflow limitation, gas-exchange impairment, and increased work of breathing can cause fatigue and dyspnea during activity. Deconditioned muscles consume more oxygen, adding to the respiratory burden. Graded activity and conditioning can help break the cycle of debilitation.',
    planning: {
      goal: 'Improvement in activity tolerance.',
      outcomes: [
        'The patient completes a graded activity plan based on baseline functional status.',
        'Dyspnea and fatigue during activity are reduced or recover with planned rest.',
        'The patient uses breathing techniques and paces activities appropriately.'
      ]
    },
    interventions: {
      independent: [
        I('Assess the patient’s current level of functioning and response to activity.', 'Baseline assessment helps individualize activity and avoid excessive respiratory distress.'),
        I('Encourage alternating activity with rest periods and gradually increasing activity as tolerated.', 'Pacing permits the patient to perform activities without excessive distress.'),
        I('Teach pursed-lip and diaphragmatic breathing and encourage use during activity and episodes of dyspnea.', 'These techniques prolong expiration, decrease air trapping, and improve breathing efficiency.')
      ],
      dependent: [
        I('Provide portable oxygen during exercise only when it is prescribed and monitor the response.', 'Some patients require supplemental oxygen during exertion to maintain adequate oxygenation.')
      ],
      collaborative: [
        I('Collaborate with physical therapy or a pulmonary rehabilitation program to develop an exercise plan suited to the patient’s capabilities.', 'Graded exercise conditions respiratory and peripheral muscles and can improve activity tolerance.')
      ]
    },
    evaluation: [
      'The patient completes more activity within the individualized plan.',
      'Dyspnea and respiratory effort during activity are reduced or recover with planned rest.',
      'The patient practices pursed-lip and diaphragmatic breathing and paces activity effectively.'
    ],
    source: 'Brunner & Suddarth, 15th ed., Ch. 20, nursing process, pp. 1756–1757.'
  }
];

export const nursingCarePlans = { mi: MI_PLANS, copd: COPD_PLANS };
