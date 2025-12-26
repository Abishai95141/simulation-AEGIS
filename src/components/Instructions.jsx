import './Instructions.css';

function Instructions() {
    return (
        <div className="instructions section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">User Guide</span>
                    <h2 className="section-title">How to Use This Demo</h2>
                    <p className="section-subtitle">
                        Follow these steps to explore the AEGIS 3.0 simulation
                    </p>
                </div>

                <div className="instructions-grid">
                    {/* Step 1 */}
                    <div className="instruction-card">
                        <div className="instruction-number">1</div>
                        <div className="instruction-content">
                            <h4>Enter Patient Data</h4>
                            <p>
                                Fill in the patient information in the input panel:
                            </p>
                            <ul>
                                <li><strong>Glucose Level:</strong> Current blood glucose (40-400 mg/dL)</li>
                                <li><strong>Narrative:</strong> Free-text describing symptoms, activities, stress</li>
                                <li><strong>Meal Time:</strong> Hours since last meal</li>
                                <li><strong>Insulin Dose:</strong> Last insulin bolus in units</li>
                                <li><strong>Activity Level:</strong> Low, Medium, or High</li>
                                <li><strong>Time of Day:</strong> Used for circadian effect modulation</li>
                            </ul>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="instruction-card">
                        <div className="instruction-number">2</div>
                        <div className="instruction-content">
                            <h4>Run the Simulation</h4>
                            <p>
                                Click the <strong>Run Simulation</strong> button to start processing.
                                Watch as each layer activates sequentially:
                            </p>
                            <ul>
                                <li><strong>L1:</strong> Extracts semantic concepts from your narrative</li>
                                <li><strong>L2:</strong> Estimates hidden physiological states</li>
                                <li><strong>L3:</strong> Calculates individual treatment effect</li>
                                <li><strong>L4:</strong> Proposes optimal action via Thompson Sampling</li>
                                <li><strong>L5:</strong> Applies safety constraints and verification</li>
                            </ul>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="instruction-card">
                        <div className="instruction-number">3</div>
                        <div className="instruction-content">
                            <h4>Review Safe Output</h4>
                            <p>
                                The final panel shows the <strong>Safe Treatment Output</strong>:
                            </p>
                            <ul>
                                <li><strong>Safety Tier:</strong> 1 (Emergency), 2 (Block), 3 (Warning), 4 (Allow)</li>
                                <li><strong>Recommended Action:</strong> The safety-verified treatment</li>
                                <li><strong>Action Modified:</strong> Whether L5 changed the L4 proposal</li>
                                <li><strong>STL / Seldonian:</strong> Formal verification status</li>
                            </ul>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="instruction-card">
                        <div className="instruction-number">4</div>
                        <div className="instruction-content">
                            <h4>Try Different Scenarios</h4>
                            <p>
                                Experiment with different inputs to see how the system responds:
                            </p>
                            <div className="scenario-list">
                                <div className="scenario">
                                    <span className="scenario-name">Low Glucose (55 mg/dL)</span>
                                    <span className="scenario-result">→ Tier 1 Emergency, carbs recommended</span>
                                </div>
                                <div className="scenario">
                                    <span className="scenario-name">High Glucose (280 mg/dL)</span>
                                    <span className="scenario-result">→ Insulin correction, carbs blocked</span>
                                </div>
                                <div className="scenario">
                                    <span className="scenario-name">Stress keywords in narrative</span>
                                    <span className="scenario-result">→ Treatment proxies detected (affects L3)</span>
                                </div>
                                <div className="scenario">
                                    <span className="scenario-name">Normal glucose, high activity</span>
                                    <span className="scenario-result">→ Conservative recommendations</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technical Notes */}
                <div className="tech-notes">
                    <h3>Technical Notes</h3>
                    <div className="notes-grid">
                        <div className="note">
                            <h5>Simulation Fidelity</h5>
                            <p>
                                This demo uses simplified JavaScript implementations of the AEGIS algorithms
                                for visualization purposes. The actual research uses Python with physiological
                                models (Bergman Minimal Model, UVA/Padova simulator).
                            </p>
                        </div>
                        <div className="note">
                            <h5>Semantic Extraction</h5>
                            <p>
                                Keywords like "tired", "stress", "exercise", "hungry" are mapped to
                                SNOMED-CT concepts. In the real system, this uses LLM-based extraction
                                with constrained generation.
                            </p>
                        </div>
                        <div className="note">
                            <h5>Treatment Effects</h5>
                            <p>
                                Treatment effects vary with time of day (circadian modulation).
                                Morning and evening have different insulin sensitivity coefficients.
                            </p>
                        </div>
                        <div className="note">
                            <h5>Safety Thresholds</h5>
                            <p>
                                Tier 1: Glucose &lt;54 or &gt;400 mg/dL<br />
                                Tier 2: 54-70 or insulin blocked<br />
                                Tier 3: 70-80 (caution zone)
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Instructions;
