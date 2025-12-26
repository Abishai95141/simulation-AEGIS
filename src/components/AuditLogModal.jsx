import './AuditLogModal.css';

function AuditLogModal({ isOpen, onClose, simulationResults }) {
    if (!isOpen || !simulationResults) return null;

    const { layers, patientData } = simulationResults;
    const [l1, l2, l3, l4, l5] = layers;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <div className="modal-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                        </svg>
                        <h2>Scientific Audit Log</h2>
                    </div>
                    <button className="modal-close" onClick={onClose}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                <div className="modal-body">
                    {/* Input Summary */}
                    <div className="audit-section input-summary">
                        <h4>Input Parameters</h4>
                        <div className="audit-grid compact">
                            <div className="audit-item">
                                <span className="audit-label">Glucose</span>
                                <span className="audit-value mono">{patientData.glucose} mg/dL</span>
                            </div>
                            <div className="audit-item">
                                <span className="audit-label">Time</span>
                                <span className="audit-value mono">{patientData.timeOfDay}</span>
                            </div>
                            <div className="audit-item">
                                <span className="audit-label">Last Meal</span>
                                <span className="audit-value mono">{patientData.mealTime}h ago</span>
                            </div>
                            <div className="audit-item">
                                <span className="audit-label">Insulin Dose</span>
                                <span className="audit-value mono">{patientData.insulinDose}U</span>
                            </div>
                        </div>
                    </div>

                    {/* Layer 1: Semantic Sensorium */}
                    <div className="audit-section layer-1">
                        <div className="layer-header">
                            <span className="layer-badge" style={{ background: '#3b82f6' }}>L1</span>
                            <h4>Semantic Sensorium</h4>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Extracted Keywords</span>
                            <div className="audit-value mono">
                                {l1.audit.extractedKeywords.length > 0
                                    ? `[ ${l1.audit.extractedKeywords.map(k => `"${k}"`).join(', ')} ]`
                                    : '[ ]'}
                            </div>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Causal Proxies</span>
                            <div className="audit-nested">
                                <div className="audit-item">
                                    <span className="audit-sublabel">Z<sub>t</sub> (Treatment)</span>
                                    <span className="audit-value mono">{l1.audit.causalProxies.Z_t}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">W<sub>t</sub> (Outcome)</span>
                                    <span className="audit-value mono">{l1.audit.causalProxies.W_t}</span>
                                </div>
                                {l1.audit.causalProxies.treatmentProxyLabels.length > 0 && (
                                    <div className="proxy-labels">
                                        Treatment: {l1.audit.causalProxies.treatmentProxyLabels.join(', ')}
                                    </div>
                                )}
                                {l1.audit.causalProxies.outcomeProxyLabels.length > 0 && (
                                    <div className="proxy-labels">
                                        Outcome: {l1.audit.causalProxies.outcomeProxyLabels.join(', ')}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Semantic Entropy</span>
                            <div className="audit-nested">
                                <div className="audit-item">
                                    <span className="audit-sublabel">H<sub>sem</sub></span>
                                    <span className="audit-value mono">{l1.audit.semanticEntropyDetails.H_sem}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">Threshold (δ)</span>
                                    <span className="audit-value mono">{l1.audit.semanticEntropyDetails.threshold_delta}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">Exceeded?</span>
                                    <span className={`audit-flag ${l1.audit.semanticEntropyDetails.exceededThreshold ? 'warning' : 'ok'}`}>
                                        {l1.audit.semanticEntropyDetails.exceededThreshold ? 'YES → HITL TRIGGERED' : 'NO'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Layer 2: Adaptive Digital Twin */}
                    <div className="audit-section layer-2">
                        <div className="layer-header">
                            <span className="layer-badge" style={{ background: '#8b5cf6' }}>L2</span>
                            <h4>Adaptive Digital Twin</h4>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Active Regime</span>
                            <span className="audit-value mono highlight">{l2.audit.activeRegime}</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Regime Reason</span>
                            <span className="audit-value mono">{l2.audit.regimeReason}</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">State Uncertainty</span>
                            <div className="audit-nested">
                                <div className="audit-item">
                                    <span className="audit-sublabel">P<sub>t</sub></span>
                                    <span className="audit-value mono">{l2.audit.stateUncertainty.P_t}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">det(Σ)</span>
                                    <span className="audit-value mono">{l2.audit.stateUncertainty.covarianceDeterminant}</span>
                                </div>
                            </div>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Predicted Trajectory (4h)</span>
                            <div className="trajectory-table">
                                <table>
                                    <thead>
                                        <tr>
                                            {l2.audit.predictedTrajectory4h.map((p, i) => (
                                                <th key={i}>{p.time}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            {l2.audit.predictedTrajectory4h.map((p, i) => (
                                                <td key={i} className="mono">{p.glucose}</td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Layer 3: Causal Inference Engine */}
                    <div className="audit-section layer-3">
                        <div className="layer-header">
                            <span className="layer-badge" style={{ background: '#ec4899' }}>L3</span>
                            <h4>Causal Inference Engine</h4>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Treatment Effect (τ)</span>
                            <span className="audit-value mono large">{l3.audit.treatmentEffect_tau} mg/dL/U</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">95% Confidence Interval</span>
                            <span className="audit-value mono">
                                [ {l3.audit.confidenceInterval.lower}, {l3.audit.confidenceInterval.upper} ]
                            </span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">CI Width</span>
                            <span className="audit-value mono">{l3.audit.confidenceInterval.width}</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Harmonic Components</span>
                            <div className="audit-nested">
                                <div className="audit-item">
                                    <span className="audit-sublabel">ψ₀ (baseline)</span>
                                    <span className="audit-value mono">{l3.audit.harmonicComponents.psi_0}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">ψ<sub>c1</sub> (cos)</span>
                                    <span className="audit-value mono">{l3.audit.harmonicComponents.psi_c1}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">ψ<sub>s1</sub> (sin)</span>
                                    <span className="audit-value mono">{l3.audit.harmonicComponents.psi_s1}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Layer 4: Decision Engine */}
                    <div className="audit-section layer-4">
                        <div className="layer-header">
                            <span className="layer-badge" style={{ background: '#f59e0b' }}>L4</span>
                            <h4>Decision Engine</h4>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Proposed Action (pre-safety)</span>
                            <span className="audit-value mono">{l4.audit.proposedActionBeforeSafety}</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Randomization Probability (p<sub>t</sub>)</span>
                            <span className="audit-value mono">{l4.audit.randomizationProbability_p_t}</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Safety Blocking Status</span>
                            <span className={`audit-flag ${l5.actionModified ? 'blocked' : 'allowed'}`}>
                                {l5.actionModified ? 'BLOCKED' : 'ALLOWED'}
                            </span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Posterior Samples</span>
                            <div className="samples-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Action</th>
                                            <th>Reward</th>
                                            <th>E[G]</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {l4.audit.posteriorSamples.slice(0, 3).map((s, i) => (
                                            <tr key={i}>
                                                <td>{s.action}</td>
                                                <td className="mono">{s.sampledReward}</td>
                                                <td className="mono">{s.expectedGlucose}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Layer 5: Simplex Safety Supervisor */}
                    <div className="audit-section layer-5">
                        <div className="layer-header">
                            <span className="layer-badge" style={{ background: '#22c55e' }}>L5</span>
                            <h4>Simplex Safety Supervisor</h4>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Safety Tier</span>
                            <span className="audit-value mono highlight">{l5.audit.safetyTierTriggered}</span>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Reachability Analysis</span>
                            <div className="audit-nested">
                                <div className="audit-item">
                                    <span className="audit-sublabel">Worst-Case Low</span>
                                    <span className="audit-value mono">{l5.audit.reachabilityAnalysis.worstCaseLow} mg/dL</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">Worst-Case High</span>
                                    <span className="audit-value mono">{l5.audit.reachabilityAnalysis.worstCaseHigh} mg/dL</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">Horizon</span>
                                    <span className="audit-value mono">{l5.audit.reachabilityAnalysis.horizonMinutes} min</span>
                                </div>
                            </div>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">STL Specifications</span>
                            <div className="stl-specs">
                                {Object.entries(l5.audit.stlSpecifications).map(([spec, status]) => (
                                    <div key={spec} className="stl-item">
                                        <span className="stl-spec mono">{spec}</span>
                                        <span className={`stl-status ${status === 'SATISFIED' ? 'satisfied' : 'violated'}`}>
                                            {status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="audit-row">
                            <span className="audit-label">Seldonian Constraint</span>
                            <div className="audit-nested">
                                <div className="audit-item constraint-spec">
                                    <span className="audit-value mono">{l5.audit.seldonianConstraint.constraint}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">Violation Prob</span>
                                    <span className="audit-value mono">{l5.audit.seldonianConstraint.violationProbability}</span>
                                </div>
                                <div className="audit-item">
                                    <span className="audit-sublabel">Satisfied</span>
                                    <span className={`audit-flag ${l5.audit.seldonianConstraint.satisfied ? 'ok' : 'violated'}`}>
                                        {l5.audit.seldonianConstraint.satisfied ? 'YES ✓' : 'NO ✗'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="audit-row final-action">
                            <span className="audit-label">Final Verified Action</span>
                            <span className="audit-value mono large">{l5.audit.finalVerifiedAction}</span>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <span className="footer-note">
                        All values computed in real-time based on AEGIS 3.0 simulation logic
                    </span>
                    <button className="btn btn-secondary" onClick={onClose}>
                        Close Report
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AuditLogModal;
