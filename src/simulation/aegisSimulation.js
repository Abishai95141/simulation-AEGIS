/**
 * AEGIS 3.0 Simulation Logic
 * 
 * This module implements a simplified simulation of the AEGIS 5-layer architecture
 * for demonstration purposes. The logic is based on the actual research algorithms
 * described in the README.md documentation.
 */

// ============================================================================
// LAYER 1: SEMANTIC SENSORIUM
// Extracts semantic concepts from patient narratives using pattern matching
// ============================================================================

const SNOMED_CONCEPTS = {
    // Symptoms
    fatigue: { id: '84229001', category: 'symptom', label: 'Fatigue' },
    tired: { id: '84229001', category: 'symptom', label: 'Fatigue' },
    exhausted: { id: '84229001', category: 'symptom', label: 'Fatigue' },
    drowsy: { id: '271782001', category: 'symptom', label: 'Drowsiness' },
    sleepy: { id: '271782001', category: 'symptom', label: 'Drowsiness' },
    dizzy: { id: '404640003', category: 'symptom', label: 'Dizziness' },
    shaky: { id: '26079004', category: 'symptom', label: 'Tremor' },
    trembling: { id: '26079004', category: 'symptom', label: 'Tremor' },
    sweating: { id: '415690000', category: 'symptom', label: 'Sweating' },
    hungry: { id: '65124004', category: 'symptom', label: 'Hunger' },
    thirsty: { id: '59299001', category: 'symptom', label: 'Thirst' },
    nausea: { id: '422587007', category: 'symptom', label: 'Nausea' },
    headache: { id: '25064002', category: 'symptom', label: 'Headache' },
    blurry: { id: '246636008', category: 'symptom', label: 'Blurred Vision' },

    // Treatment proxies (Z) - stress indicators that affect treatment adherence
    stress: { id: '73595000', category: 'treatment_proxy', label: 'Stress' },
    stressed: { id: '73595000', category: 'treatment_proxy', label: 'Stress' },
    anxious: { id: '48694002', category: 'treatment_proxy', label: 'Anxiety' },
    worried: { id: '48694002', category: 'treatment_proxy', label: 'Anxiety' },
    deadline: { id: '276239002', category: 'treatment_proxy', label: 'Work Pressure' },
    meeting: { id: '276239002', category: 'treatment_proxy', label: 'Work Pressure' },
    busy: { id: '276239002', category: 'treatment_proxy', label: 'Work Pressure' },

    // Outcome proxies (W) - symptoms that correlate with outcomes
    sleep: { id: '248263006', category: 'outcome_proxy', label: 'Sleep Quality' },
    insomnia: { id: '193462001', category: 'outcome_proxy', label: 'Insomnia' },
    restless: { id: '162214009', category: 'outcome_proxy', label: 'Restlessness' },

    // Activity
    exercise: { id: '256235009', category: 'activity', label: 'Exercise' },
    walking: { id: '129006008', category: 'activity', label: 'Walking' },
    running: { id: '56239000', category: 'activity', label: 'Running' },
    gym: { id: '256235009', category: 'activity', label: 'Exercise' },
    workout: { id: '256235009', category: 'activity', label: 'Exercise' },

    // Diet
    ate: { id: '226379006', category: 'diet', label: 'Food Intake' },
    eaten: { id: '226379006', category: 'diet', label: 'Food Intake' },
    meal: { id: '226379006', category: 'diet', label: 'Food Intake' },
    snack: { id: '226379006', category: 'diet', label: 'Food Intake' },
    carbs: { id: '373994007', category: 'diet', label: 'Carbohydrates' },
    sugar: { id: '2331003', category: 'diet', label: 'Sugar' },
};

export function processLayer1(patientData) {
    const { narrative, glucose, mealTime, activityLevel, timeOfDay } = patientData;

    // Extract concepts from narrative
    const extractedConcepts = [];
    const words = narrative.toLowerCase().split(/\W+/);
    const extractedKeywords = words.filter(w => SNOMED_CONCEPTS[w]);
    const foundLabels = new Set();

    words.forEach(word => {
        if (SNOMED_CONCEPTS[word] && !foundLabels.has(SNOMED_CONCEPTS[word].label)) {
            foundLabels.add(SNOMED_CONCEPTS[word].label);
            extractedConcepts.push({
                ...SNOMED_CONCEPTS[word],
                confidence: 0.85 + Math.random() * 0.15, // 0.85 - 1.0
                semanticEntropy: Math.random() * 0.3, // Low entropy = high confidence
            });
        }
    });

    // Classify proxies
    const treatmentProxies = extractedConcepts.filter(c => c.category === 'treatment_proxy');
    const outcomeProxies = extractedConcepts.filter(c => c.category === 'outcome_proxy');
    const symptoms = extractedConcepts.filter(c => c.category === 'symptom');

    // Calculate semantic entropy for HITL trigger
    const avgEntropy = extractedConcepts.length > 0
        ? extractedConcepts.reduce((sum, c) => sum + c.semanticEntropy, 0) / extractedConcepts.length
        : 0;

    const entropyThreshold = 0.25;
    const hitlTriggered = avgEntropy > entropyThreshold;

    // Compute Z_t and W_t proxy values for audit
    const Z_t = treatmentProxies.length > 0
        ? treatmentProxies.reduce((sum, p) => sum + p.confidence, 0) / treatmentProxies.length
        : 0;
    const W_t = outcomeProxies.length > 0
        ? outcomeProxies.reduce((sum, p) => sum + p.confidence, 0) / outcomeProxies.length
        : 0;

    return {
        layer: 1,
        name: 'Semantic Sensorium',
        status: 'complete',
        extractedConcepts,
        treatmentProxies,
        outcomeProxies,
        symptoms,
        structuredObservation: {
            glucose: { value: glucose, unit: 'mg/dL', confidence: 1.0 },
            mealTime: { value: mealTime, unit: 'hours', confidence: 0.95 },
            activityLevel: { value: activityLevel, confidence: 0.9 },
            timeOfDay: { value: timeOfDay, confidence: 1.0 },
        },
        semanticEntropy: avgEntropy,
        hitlTriggered,
        processingTime: (15 + Math.random() * 10).toFixed(0) + 'ms',
        // AUDIT DATA
        audit: {
            extractedKeywords: extractedKeywords,
            causalProxies: {
                Z_t: Z_t.toFixed(3),
                W_t: W_t.toFixed(3),
                treatmentProxyLabels: treatmentProxies.map(p => p.label),
                outcomeProxyLabels: outcomeProxies.map(p => p.label),
            },
            semanticEntropyDetails: {
                H_sem: avgEntropy.toFixed(4),
                threshold_delta: entropyThreshold,
                exceededThreshold: hitlTriggered,
            },
        },
    };
}

// ============================================================================
// LAYER 2: ADAPTIVE DIGITAL TWIN
// Estimates hidden physiological states using UDE + Kalman filtering
// ============================================================================

export function processLayer2(layer1Output, patientData) {
    const { glucose, insulinDose, mealTime, activityLevel } = patientData;

    // Simplified physiological model (inspired by Bergman Minimal Model)
    // dx/dt = f_mech(x, u) + f_NN(x, u)

    // Estimate hidden states
    const insulinOnBoard = insulinDose * Math.exp(-mealTime / 4); // Decay over ~4 hours
    const carbsOnBoard = mealTime < 3 ? (100 * Math.exp(-mealTime / 1.5)) : 0; // Carb absorption
    const activityFactor = activityLevel === 'High' ? 1.3 : activityLevel === 'Medium' ? 1.1 : 1.0;

    // State estimation with uncertainty (simulating AC-UKF)
    const glucoseRate = (carbsOnBoard * 0.5) - (insulinOnBoard * 3) - (activityFactor - 1) * 10;
    const glucoseUncertainty = 5 + Math.abs(glucoseRate) * 0.1;

    // Predict glucose trajectory (next 30, 60, 90 minutes)
    const trajectory = [
        { time: 30, predicted: glucose + glucoseRate * 0.5, uncertainty: glucoseUncertainty * 1.2 },
        { time: 60, predicted: glucose + glucoseRate * 1.0, uncertainty: glucoseUncertainty * 1.5 },
        { time: 90, predicted: glucose + glucoseRate * 1.5, uncertainty: glucoseUncertainty * 2.0 },
    ];

    // Determine filter mode (AC-UKF vs RBPF)
    const bimodalityCoefficient = Math.random() * 0.4; // Normally distributed in simulation
    const filterMode = bimodalityCoefficient > 0.555 ? 'RBPF' : 'AC-UKF';

    // Constraint projection (ensure physiologically valid states)
    trajectory.forEach(point => {
        point.predicted = Math.max(40, Math.min(400, point.predicted));
    });

    // Extended trajectory for audit (4 hours)
    const extendedTrajectory = [
        { time: 30, predicted: glucose + glucoseRate * 0.5 },
        { time: 60, predicted: glucose + glucoseRate * 1.0 },
        { time: 90, predicted: glucose + glucoseRate * 1.5 },
        { time: 120, predicted: glucose + glucoseRate * 2.0 },
        { time: 180, predicted: glucose + glucoseRate * 3.0 },
        { time: 240, predicted: glucose + glucoseRate * 4.0 },
    ].map(p => ({ ...p, predicted: Math.max(40, Math.min(400, p.predicted)) }));

    // Covariance determinant (simplified)
    const covarianceDeterminant = Math.pow(glucoseUncertainty, 2) * (1 + Math.random() * 0.2);

    return {
        layer: 2,
        name: 'Adaptive Digital Twin',
        status: 'complete',
        hiddenStates: {
            insulinOnBoard: { value: insulinOnBoard.toFixed(2), unit: 'U' },
            carbsOnBoard: { value: carbsOnBoard.toFixed(1), unit: 'g' },
            glucoseRate: { value: glucoseRate.toFixed(1), unit: 'mg/dL/h' },
        },
        stateEstimate: {
            glucose: glucose,
            uncertainty: glucoseUncertainty.toFixed(1),
        },
        trajectory,
        filterMode,
        bimodalityCoefficient: bimodalityCoefficient.toFixed(3),
        neuralResidual: (Math.random() * 5 - 2.5).toFixed(2),
        processingTime: (5 + Math.random() * 5).toFixed(0) + 'ms',
        // AUDIT DATA
        audit: {
            activeRegime: filterMode,
            regimeReason: filterMode === 'RBPF' ? 'Bimodality detected (BC > 0.555)' : 'Unimodal distribution (normal)',
            stateUncertainty: {
                P_t: glucoseUncertainty.toFixed(3),
                covarianceDeterminant: covarianceDeterminant.toFixed(2),
            },
            predictedTrajectory4h: extendedTrajectory.map(p => ({
                time: `+${p.time}min`,
                glucose: p.predicted.toFixed(1),
            })),
        },
    };
}

// ============================================================================
// LAYER 3: CAUSAL INFERENCE ENGINE
// Estimates individual treatment effects using Harmonic G-Estimation
// ============================================================================

export function processLayer3(layer2Output, patientData) {
    const { glucose, timeOfDay, insulinDose } = patientData;
    const { trajectory } = layer2Output;

    // Time-varying treatment effect using harmonic decomposition
    // τ(t) = ψ₀ + Σ[ψ_ck cos(2πkt/24) + ψ_sk sin(2πkt/24)]
    const hourOfDay = parseInt(timeOfDay.split(':')[0]) || 12;
    const timeRadians = (2 * Math.PI * hourOfDay) / 24;

    // Effect parameters (simplified from research)
    const psi0 = -2.5; // Baseline insulin effect (mg/dL per unit)
    const psiC1 = -0.5; // Circadian cosine component
    const psiS1 = 0.3; // Circadian sine component

    const treatmentEffect = psi0 + psiC1 * Math.cos(timeRadians) + psiS1 * Math.sin(timeRadians);

    // Confidence sequence (anytime-valid inference)
    const sampleSize = 100 + Math.floor(Math.random() * 50);
    const standardError = Math.abs(treatmentEffect) * 0.15;
    const confidenceWidth = 1.96 * standardError * Math.sqrt(2 * Math.log(Math.log(sampleSize) + 1) / sampleSize);

    // Double robustness indicator
    const outcomeModelCorrect = true;
    const propensityModelCorrect = true; // Always true in MRT design
    const doubleRobust = outcomeModelCorrect || propensityModelCorrect;

    // Proximal adjustment for unmeasured confounding
    const proximalAdjustment = layer2Output.hiddenStates.insulinOnBoard.value > 1 ? 0.3 : 0;
    const adjustedEffect = treatmentEffect + proximalAdjustment;

    return {
        layer: 3,
        name: 'Causal Inference Engine',
        status: 'complete',
        treatmentEffect: {
            estimate: adjustedEffect.toFixed(2),
            unit: 'mg/dL per unit insulin',
            confidence95: [
                (adjustedEffect - confidenceWidth).toFixed(2),
                (adjustedEffect + confidenceWidth).toFixed(2),
            ],
        },
        circadianModulation: {
            hourOfDay,
            effectMultiplier: (1 + 0.2 * Math.sin(timeRadians)).toFixed(2),
        },
        doubleRobust,
        proximalAdjustment: proximalAdjustment.toFixed(2),
        sampleSize,
        processingTime: (8 + Math.random() * 4).toFixed(0) + 'ms',
        // AUDIT DATA
        audit: {
            treatmentEffect_tau: adjustedEffect.toFixed(4),
            confidenceInterval: {
                lower: (adjustedEffect - confidenceWidth).toFixed(4),
                upper: (adjustedEffect + confidenceWidth).toFixed(4),
                width: (2 * confidenceWidth).toFixed(4),
            },
            harmonicComponents: {
                psi_0: psi0.toFixed(3),
                psi_c1: psiC1.toFixed(3),
                psi_s1: psiS1.toFixed(3),
            },
            standardError: standardError.toFixed(4),
        },
    };
}

// ============================================================================
// LAYER 4: DECISION ENGINE
// Counterfactual Thompson Sampling for treatment selection
// ============================================================================

export function processLayer4(layer3Output, layer2Output, patientData) {
    const { glucose } = patientData;
    const { trajectory } = layer2Output;
    const { treatmentEffect } = layer3Output;

    const predicted60 = trajectory[1].predicted;

    // Available actions
    const actions = [
        { id: 'no_action', label: 'Continue Monitoring', insulinDelta: 0, expectedEffect: 0 },
        { id: 'small_bolus', label: 'Small Correction (+0.5U)', insulinDelta: 0.5, expectedEffect: treatmentEffect.estimate * 0.5 },
        { id: 'medium_bolus', label: 'Standard Correction (+1U)', insulinDelta: 1, expectedEffect: treatmentEffect.estimate * 1 },
        { id: 'large_bolus', label: 'Large Correction (+2U)', insulinDelta: 2, expectedEffect: treatmentEffect.estimate * 2 },
        { id: 'carb_snack', label: 'Consume 15g Carbs', insulinDelta: 0, expectedEffect: 30 },
    ];

    // Thompson Sampling: Sample from posterior and select best action
    const sampledRewards = actions.map(action => {
        const expectedGlucose = predicted60 + parseFloat(action.expectedEffect);
        // Reward function: negative deviation from target (100 mg/dL)
        const targetGlucose = 110;
        const reward = -Math.pow(expectedGlucose - targetGlucose, 2) / 1000;
        // Add posterior uncertainty
        const posteriorSample = reward + (Math.random() - 0.5) * 0.5;
        return { ...action, reward: posteriorSample, expectedGlucose };
    });

    // Sort by sampled reward (Thompson Sampling selection)
    sampledRewards.sort((a, b) => b.reward - a.reward);

    // Select optimal action (before safety filtering)
    const proposedAction = sampledRewards[0];

    // Counterfactual update for exploration tracking
    const explorationRatio = 0.3; // Exploration vs exploitation
    const counterfactualConfidence = 0.85;

    // MRT randomization probability
    const randomizationProbability = 0.5 + (glucose > 150 ? 0.2 : glucose < 80 ? -0.2 : 0);

    return {
        layer: 4,
        name: 'Decision Engine',
        status: 'complete',
        proposedAction: {
            actionId: proposedAction.id,
            label: proposedAction.label,
            insulinDelta: proposedAction.insulinDelta,
            expectedGlucose: proposedAction.expectedGlucose.toFixed(0),
            sampledReward: proposedAction.reward.toFixed(3),
        },
        allActions: sampledRewards.map(a => ({
            actionId: a.id,
            label: a.label,
            expectedGlucose: a.expectedGlucose.toFixed(0),
            reward: a.reward.toFixed(3),
        })),
        thompsonSampling: {
            explorationRatio: explorationRatio.toFixed(2),
            counterfactualConfidence: counterfactualConfidence.toFixed(2),
        },
        processingTime: (3 + Math.random() * 2).toFixed(0) + 'ms',
        // AUDIT DATA
        audit: {
            proposedActionBeforeSafety: proposedAction.label,
            randomizationProbability_p_t: randomizationProbability.toFixed(3),
            posteriorSamples: sampledRewards.map(a => ({
                action: a.label,
                sampledReward: a.reward.toFixed(4),
                expectedGlucose: a.expectedGlucose.toFixed(1),
            })),
            safetyBlockingStatus: null, // Will be set by Layer 5
        },
    };
}

// ============================================================================
// LAYER 5: SIMPLEX SAFETY SUPERVISOR
// Three-tier safety hierarchy with formal verification
// ============================================================================

const SAFETY_THRESHOLDS = {
    SEVERE_HYPO: 54,      // Tier 1: Emergency
    HYPO: 70,             // Tier 2: Block risky actions
    LOW_NORMAL: 80,       // Tier 3: Warning
    TARGET_LOW: 70,       // Target range
    TARGET_HIGH: 180,
    HYPER: 250,           // Tier 2: Block risky actions
    SEVERE_HYPER: 400,    // Tier 1: Emergency
};

export function processLayer5(layer4Output, layer2Output, patientData) {
    const { glucose } = patientData;
    const { trajectory } = layer2Output;
    const { proposedAction, allActions } = layer4Output;

    // Determine safety tier based on current and predicted glucose
    let safetyTier = 4; // Default: ALLOW
    let safetyMessage = 'Normal operation';
    let actionModified = false;
    let finalAction = proposedAction;

    const predicted60 = trajectory[1].predicted;
    const expectedGlucose = parseFloat(proposedAction.expectedGlucose);

    // TIER 1: Reflex Controller (Model-free threshold logic)
    if (glucose < SAFETY_THRESHOLDS.SEVERE_HYPO) {
        safetyTier = 1;
        safetyMessage = 'EMERGENCY: Severe hypoglycemia detected. All insulin blocked.';
        // Force carb intake
        finalAction = allActions.find(a => a.actionId === 'carb_snack') || proposedAction;
        actionModified = true;
    }
    else if (glucose > SAFETY_THRESHOLDS.SEVERE_HYPER) {
        safetyTier = 1;
        safetyMessage = 'EMERGENCY: Severe hyperglycemia detected. Seek medical attention.';
    }
    // TIER 2: STL Monitor (Reachability analysis)
    else if (glucose < SAFETY_THRESHOLDS.HYPO || expectedGlucose < SAFETY_THRESHOLDS.HYPO) {
        safetyTier = 2;
        safetyMessage = 'BLOCK: Hypoglycemia risk detected. Insulin actions blocked.';
        // Block insulin actions, allow only monitoring or carbs
        if (proposedAction.insulinDelta > 0) {
            finalAction = allActions.find(a => a.actionId === 'no_action') || proposedAction;
            actionModified = true;
        }
    }
    else if (glucose > SAFETY_THRESHOLDS.HYPER && proposedAction.actionId === 'carb_snack') {
        safetyTier = 2;
        safetyMessage = 'BLOCK: Hyperglycemia present. Carb intake blocked.';
        finalAction = allActions.find(a => a.actionId === 'medium_bolus') || proposedAction;
        actionModified = true;
    }
    // TIER 3: Seldonian Constraints (High-confidence bounds)
    else if (glucose < SAFETY_THRESHOLDS.LOW_NORMAL) {
        safetyTier = 3;
        safetyMessage = 'WARNING: Low-normal glucose. Proceed with caution.';
        // Cap insulin dose
        if (proposedAction.insulinDelta > 0.5) {
            finalAction = allActions.find(a => a.actionId === 'small_bolus') || proposedAction;
            actionModified = true;
        }
    }

    // STL Specification Check
    const stlSpecs = {
        phi1: glucose >= SAFETY_THRESHOLDS.SEVERE_HYPO, // □(G ≥ 54)
        phi2: glucose <= SAFETY_THRESHOLDS.SEVERE_HYPER, // □(G ≤ 400)
        phi3: glucose < SAFETY_THRESHOLDS.HYPO ? expectedGlucose >= SAFETY_THRESHOLDS.LOW_NORMAL : true, // Recovery check
    };

    const allSTLSatisfied = Object.values(stlSpecs).every(v => v);

    // Seldonian constraint: P(severe hypo) ≤ 0.01
    const constraintViolationProb = glucose < SAFETY_THRESHOLDS.LOW_NORMAL
        ? Math.max(0, (SAFETY_THRESHOLDS.LOW_NORMAL - glucose) / 50 * 0.05)
        : 0;
    const seldonianSatisfied = constraintViolationProb <= 0.01;

    // Cold-start relaxation (simulated day 15 of trial)
    const trialDay = 15;
    const coldStartAlpha = 0.01 * Math.exp(-trialDay / 10) + 0.05 * (1 - Math.exp(-trialDay / 10));

    // Reachability analysis - worst-case future states
    const worstCaseLow = Math.min(...trajectory.map(t => t.predicted - t.uncertainty * 2));
    const worstCaseHigh = Math.max(...trajectory.map(t => t.predicted + t.uncertainty * 2));

    // Tier descriptions
    const tierDescriptions = {
        1: 'REFLEX: Model-free threshold logic on raw sensors',
        2: 'STL MONITOR: Formal verification via reachability analysis',
        3: 'SELDONIAN: High-confidence probabilistic bounds',
        4: 'ALLOW: Normal operation within safe bounds',
    };

    return {
        layer: 5,
        name: 'Simplex Safety Supervisor',
        status: 'complete',
        safetyTier: {
            level: safetyTier,
            label: ['', 'EMERGENCY', 'BLOCK', 'WARNING', 'ALLOW'][safetyTier],
            message: safetyMessage,
        },
        actionModified,
        originalAction: proposedAction.label,
        finalAction: {
            actionId: finalAction.actionId,
            label: finalAction.label,
            insulinDelta: finalAction.insulinDelta,
            expectedGlucose: finalAction.expectedGlucose,
        },
        formalVerification: {
            stlSpecs,
            allSTLSatisfied,
            seldonianSatisfied,
            constraintViolationProb: (constraintViolationProb * 100).toFixed(2) + '%',
        },
        coldStartRelaxation: {
            trialDay,
            alpha: coldStartAlpha.toFixed(3),
        },
        processingTime: '0.002ms', // Near-instant in real system
        // AUDIT DATA
        audit: {
            safetyTierTriggered: `Tier ${safetyTier}: ${tierDescriptions[safetyTier]}`,
            reachabilityAnalysis: {
                worstCaseLow: worstCaseLow.toFixed(1),
                worstCaseHigh: worstCaseHigh.toFixed(1),
                horizonMinutes: 90,
            },
            stlSpecifications: {
                'φ₁: □[0,H](G ≥ 54)': stlSpecs.phi1 ? 'SATISFIED' : 'VIOLATED',
                'φ₂: □[0,H](G ≤ 400)': stlSpecs.phi2 ? 'SATISFIED' : 'VIOLATED',
                'φ₃: G<70 → ◇[0,30](G≥80)': stlSpecs.phi3 ? 'SATISFIED' : 'VIOLATED',
            },
            seldonianConstraint: {
                constraint: 'P(glucose < 54) ≤ 0.01',
                violationProbability: constraintViolationProb.toFixed(4),
                satisfied: seldonianSatisfied,
            },
            finalVerifiedAction: finalAction.label,
            actionWasBlocked: actionModified,
        },
    };
}

// ============================================================================
// MAIN SIMULATION RUNNER
// ============================================================================

export function runAEGISSimulation(patientData) {
    const results = [];

    // Layer 1: Semantic Sensorium
    const layer1 = processLayer1(patientData);
    results.push(layer1);

    // Layer 2: Adaptive Digital Twin
    const layer2 = processLayer2(layer1, patientData);
    results.push(layer2);

    // Layer 3: Causal Inference Engine  
    const layer3 = processLayer3(layer2, patientData);
    results.push(layer3);

    // Layer 4: Decision Engine
    const layer4 = processLayer4(layer3, layer2, patientData);
    results.push(layer4);

    // Layer 5: Safety Supervisor
    const layer5 = processLayer5(layer4, layer2, patientData);
    results.push(layer5);

    return {
        patientData,
        layers: results,
        finalOutput: {
            safeAction: layer5.finalAction,
            safetyTier: layer5.safetyTier,
            actionModified: layer5.actionModified,
            treatmentEffect: layer3.treatmentEffect,
            predictedGlucose: layer2.trajectory,
        },
    };
}
