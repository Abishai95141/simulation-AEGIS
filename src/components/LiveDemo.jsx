import { useState, useEffect } from 'react';
import { runAEGISSimulation } from '../simulation/aegisSimulation';
import AuditLogModal from './AuditLogModal';
import './LiveDemo.css';

const defaultPatientData = {
    glucose: 145,
    narrative: 'Feeling a bit tired after lunch. Had a stressful meeting earlier.',
    mealTime: 2,
    insulinDose: 4,
    activityLevel: 'Low',
    timeOfDay: '14:30',
};

function LiveDemo() {
    const [patientData, setPatientData] = useState(defaultPatientData);
    const [isSimulating, setIsSimulating] = useState(false);
    const [activeLayer, setActiveLayer] = useState(0);
    const [simulationResults, setSimulationResults] = useState(null);
    const [showResults, setShowResults] = useState(false);
    const [showAuditModal, setShowAuditModal] = useState(false);

    const handleInputChange = (field, value) => {
        setPatientData(prev => ({ ...prev, [field]: value }));
        // Reset results when input changes
        setShowResults(false);
        setSimulationResults(null);
        setActiveLayer(0);
    };

    const runSimulation = async () => {
        setIsSimulating(true);
        setShowResults(false);
        setActiveLayer(0);

        // Simulate each layer with delay for animation
        for (let i = 1; i <= 5; i++) {
            setActiveLayer(i);
            await new Promise(resolve => setTimeout(resolve, 800));
        }

        // Run the actual simulation
        const results = runAEGISSimulation(patientData);
        setSimulationResults(results);

        await new Promise(resolve => setTimeout(resolve, 400));
        setShowResults(true);
        setIsSimulating(false);
    };

    const getTierColor = (tier) => {
        switch (tier) {
            case 1: return 'var(--error)';
            case 2: return 'var(--warning)';
            case 3: return 'var(--accent-blue)';
            case 4: return 'var(--success)';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <div className="demo section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Interactive</span>
                    <h2 className="section-title">Live Demo</h2>
                    <p className="section-subtitle">
                        Enter patient data and watch how AEGIS processes it through all 5 layers to generate a safe treatment recommendation.
                    </p>
                </div>

                <div className="demo-grid">
                    {/* Input Panel */}
                    <div className="demo-panel input-panel">
                        <h3>Patient Data Input</h3>

                        <div className="input-group">
                            <label htmlFor="glucose">Current Glucose Level (mg/dL)</label>
                            <input
                                type="number"
                                id="glucose"
                                className="input-field"
                                value={patientData.glucose}
                                onChange={(e) => handleInputChange('glucose', parseInt(e.target.value) || 0)}
                                min="40"
                                max="400"
                            />
                            <span className="input-hint">
                                {patientData.glucose < 70 ? '⚠️ Low' :
                                    patientData.glucose > 180 ? '⚠️ High' : '✓ In range'}
                            </span>
                        </div>

                        <div className="input-group">
                            <label htmlFor="narrative">Patient Narrative</label>
                            <textarea
                                id="narrative"
                                className="input-field"
                                value={patientData.narrative}
                                onChange={(e) => handleInputChange('narrative', e.target.value)}
                                placeholder="Describe symptoms, feelings, activities..."
                                rows={3}
                            />
                            <span className="input-hint">Layer 1 extracts semantic concepts from this text</span>
                        </div>

                        <div className="input-row">
                            <div className="input-group">
                                <label htmlFor="mealTime">Hours Since Last Meal</label>
                                <input
                                    type="number"
                                    id="mealTime"
                                    className="input-field"
                                    value={patientData.mealTime}
                                    onChange={(e) => handleInputChange('mealTime', parseFloat(e.target.value) || 0)}
                                    min="0"
                                    max="12"
                                    step="0.5"
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="insulinDose">Last Insulin Dose (Units)</label>
                                <input
                                    type="number"
                                    id="insulinDose"
                                    className="input-field"
                                    value={patientData.insulinDose}
                                    onChange={(e) => handleInputChange('insulinDose', parseFloat(e.target.value) || 0)}
                                    min="0"
                                    max="20"
                                    step="0.5"
                                />
                            </div>
                        </div>

                        <div className="input-row">
                            <div className="input-group">
                                <label htmlFor="activityLevel">Activity Level</label>
                                <select
                                    id="activityLevel"
                                    className="input-field"
                                    value={patientData.activityLevel}
                                    onChange={(e) => handleInputChange('activityLevel', e.target.value)}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label htmlFor="timeOfDay">Time of Day</label>
                                <input
                                    type="time"
                                    id="timeOfDay"
                                    className="input-field"
                                    value={patientData.timeOfDay}
                                    onChange={(e) => handleInputChange('timeOfDay', e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            className="btn btn-primary simulate-btn"
                            onClick={runSimulation}
                            disabled={isSimulating}
                        >
                            {isSimulating ? (
                                <>
                                    <span className="spinner"></span>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                    </svg>
                                    Run Simulation
                                </>
                            )}
                        </button>
                    </div>

                    {/* Visualization Panel */}
                    <div className="demo-panel viz-panel">
                        <h3>Layer Processing</h3>

                        <div className="layer-viz-stack">
                            {[
                                { id: 1, name: 'Semantic Sensorium', color: '#3b82f6' },
                                { id: 2, name: 'Adaptive Digital Twin', color: '#8b5cf6' },
                                { id: 3, name: 'Causal Inference Engine', color: '#ec4899' },
                                { id: 4, name: 'Decision Engine', color: '#f59e0b' },
                                { id: 5, name: 'Safety Supervisor', color: '#22c55e' },
                            ].map((layer) => (
                                <div
                                    key={layer.id}
                                    className={`layer-viz-item ${activeLayer === layer.id ? 'active' : ''} ${activeLayer > layer.id ? 'complete' : ''}`}
                                    style={{ '--layer-color': layer.color }}
                                >
                                    <div className="layer-viz-indicator">
                                        {activeLayer > layer.id ? (
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        ) : activeLayer === layer.id ? (
                                            <span className="processing-dot"></span>
                                        ) : (
                                            <span className="layer-number">{layer.id}</span>
                                        )}
                                    </div>
                                    <div className="layer-viz-info">
                                        <span className="layer-viz-name">Layer {layer.id}: {layer.name}</span>
                                        {simulationResults && activeLayer >= layer.id && (
                                            <span className="layer-viz-time">
                                                {simulationResults.layers[layer.id - 1]?.processingTime}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Layer Details */}
                        {simulationResults && activeLayer > 0 && (
                            <div className="layer-details">
                                {activeLayer >= 1 && simulationResults.layers[0] && (
                                    <div className={`detail-card ${activeLayer === 1 ? 'active' : ''}`}>
                                        <h4>L1: Extracted Concepts</h4>
                                        <div className="concept-tags">
                                            {simulationResults.layers[0].extractedConcepts.length > 0 ? (
                                                simulationResults.layers[0].extractedConcepts.map((c, i) => (
                                                    <span key={i} className="concept-tag" data-category={c.category}>
                                                        {c.label}
                                                    </span>
                                                ))
                                            ) : (
                                                <span className="no-concepts">No specific concepts detected</span>
                                            )}
                                        </div>
                                        {simulationResults.layers[0].hitlTriggered && (
                                            <div className="hitl-warning">⚠️ HITL Review Triggered</div>
                                        )}
                                    </div>
                                )}

                                {activeLayer >= 2 && simulationResults.layers[1] && (
                                    <div className={`detail-card ${activeLayer === 2 ? 'active' : ''}`}>
                                        <h4>L2: State Estimation</h4>
                                        <div className="state-grid">
                                            <div className="state-item">
                                                <span className="state-label">Glucose Rate</span>
                                                <span className="state-value">{simulationResults.layers[1].hiddenStates.glucoseRate.value} mg/dL/h</span>
                                            </div>
                                            <div className="state-item">
                                                <span className="state-label">IOB</span>
                                                <span className="state-value">{simulationResults.layers[1].hiddenStates.insulinOnBoard.value} U</span>
                                            </div>
                                            <div className="state-item">
                                                <span className="state-label">Filter Mode</span>
                                                <span className="state-value">{simulationResults.layers[1].filterMode}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeLayer >= 3 && simulationResults.layers[2] && (
                                    <div className={`detail-card ${activeLayer === 3 ? 'active' : ''}`}>
                                        <h4>L3: Treatment Effect</h4>
                                        <div className="effect-display">
                                            <span className="effect-value">{simulationResults.layers[2].treatmentEffect.estimate}</span>
                                            <span className="effect-unit">{simulationResults.layers[2].treatmentEffect.unit}</span>
                                        </div>
                                        <div className="confidence-interval">
                                            95% CI: [{simulationResults.layers[2].treatmentEffect.confidence95[0]}, {simulationResults.layers[2].treatmentEffect.confidence95[1]}]
                                        </div>
                                    </div>
                                )}

                                {activeLayer >= 4 && simulationResults.layers[3] && (
                                    <div className={`detail-card ${activeLayer === 4 ? 'active' : ''}`}>
                                        <h4>L4: Proposed Action</h4>
                                        <div className="proposed-action">
                                            {simulationResults.layers[3].proposedAction.label}
                                        </div>
                                        <div className="expected-outcome">
                                            Expected glucose: {simulationResults.layers[3].proposedAction.expectedGlucose} mg/dL
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Final Output */}
                {showResults && simulationResults && (
                    <div className="final-output animate-slide-up">
                        <div className="output-header">
                            <h3>Safe Treatment Output</h3>
                            <div
                                className="safety-tier-badge"
                                style={{ background: getTierColor(simulationResults.finalOutput.safetyTier.level) }}
                            >
                                Tier {simulationResults.finalOutput.safetyTier.level}: {simulationResults.finalOutput.safetyTier.label}
                            </div>
                        </div>

                        <div className="output-content">
                            <div className="output-main">
                                <div className="output-action">
                                    <span className="output-label">Recommended Action</span>
                                    <span className="output-value">{simulationResults.finalOutput.safeAction.label}</span>
                                </div>

                                {simulationResults.finalOutput.actionModified && (
                                    <div className="action-modified-alert">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                        </svg>
                                        Action modified by Safety Supervisor
                                    </div>
                                )}

                                <div className="safety-message">
                                    {simulationResults.finalOutput.safetyTier.message}
                                </div>
                            </div>

                            <div className="output-details">
                                <div className="output-detail-item">
                                    <span className="detail-label">Predicted Glucose (60min)</span>
                                    <span className="detail-value">{simulationResults.finalOutput.safeAction.expectedGlucose} mg/dL</span>
                                </div>
                                <div className="output-detail-item">
                                    <span className="detail-label">Treatment Effect</span>
                                    <span className="detail-value">{simulationResults.finalOutput.treatmentEffect.estimate} mg/dL/U</span>
                                </div>
                                <div className="output-detail-item">
                                    <span className="detail-label">STL Specs Satisfied</span>
                                    <span className="detail-value">
                                        {simulationResults.layers[4].formalVerification.allSTLSatisfied ? '✓ Yes' : '✗ No'}
                                    </span>
                                </div>
                                <div className="output-detail-item">
                                    <span className="detail-label">Seldonian Satisfied</span>
                                    <span className="detail-value">
                                        {simulationResults.layers[4].formalVerification.seldonianSatisfied ? '✓ Yes' : '✗ No'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="output-actions">
                            <button
                                className="btn btn-secondary view-report-btn"
                                onClick={() => setShowAuditModal(true)}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                </svg>
                                View Detailed Report
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Audit Log Modal */}
            <AuditLogModal
                isOpen={showAuditModal}
                onClose={() => setShowAuditModal(false)}
                simulationResults={simulationResults}
            />
        </div>
    );
}

export default LiveDemo;
