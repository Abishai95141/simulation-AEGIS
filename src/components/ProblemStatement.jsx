import './ProblemStatement.css';

function ProblemStatement() {
    return (
        <div className="problem section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">The Challenge</span>
                    <h2 className="section-title">The Precision Medicine Problem</h2>
                    <p className="section-subtitle">
                        Why population-level evidence fails for individual patients
                    </p>
                </div>

                <div className="problem-grid">
                    {/* The Ergodicity Problem */}
                    <div className="problem-card featured">
                        <div className="card-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M8 12h8M12 8v8"></path>
                            </svg>
                        </div>
                        <h3>The Ergodicity Assumption</h3>
                        <p>
                            For five decades, the RCT has been the gold standard. Its validity rests on an
                            implicit assumption: <strong>ergodicity</strong>—the equivalence of ensemble averages
                            (across patients) and time averages (within one patient).
                        </p>
                        <div className="equation">
                            <code>lim(N→∞) Σᵢ Yᵢ(t) / N ≟ lim(T→∞) Σₜ Yᵢ(t) / T</code>
                        </div>
                        <p className="problem-highlight">
                            In complex biological systems, this equality <strong>demonstrably fails</strong>.
                        </p>
                    </div>

                    {/* Failure Modes */}
                    <div className="problem-card">
                        <div className="card-icon warning">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                                <line x1="12" y1="9" x2="12" y2="13"></line>
                                <line x1="12" y1="17" x2="12.01" y2="17"></line>
                            </svg>
                        </div>
                        <h3>Biological Non-Ergodicity</h3>
                        <ul className="problem-list">
                            <li>
                                <strong>Hysteresis</strong>
                                <span>History-dependent responses—past treatments affect future responses</span>
                            </li>
                            <li>
                                <strong>Non-stationarity</strong>
                                <span>Time-varying dynamics—treatment effects change over time</span>
                            </li>
                            <li>
                                <strong>Bifurcations</strong>
                                <span>Qualitative regime changes—system can shift behavioral modes</span>
                            </li>
                        </ul>
                    </div>

                    {/* The Small Data Paradox */}
                    <div className="problem-card">
                        <div className="card-icon info">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                            </svg>
                        </div>
                        <h3>The Small Data Paradox</h3>
                        <p>
                            N-of-1 trials offer a solution: the patient serves as their own control.
                            But this introduces a new challenge—<strong>T ≈ 100 observations</strong> is
                            insufficient for deep learning, yet exhibits complex temporal dependencies.
                        </p>
                    </div>

                    {/* Failed Approaches */}
                    <div className="problem-card">
                        <div className="card-icon error">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="15" y1="9" x2="9" y2="15"></line>
                                <line x1="9" y1="9" x2="15" y2="15"></line>
                            </svg>
                        </div>
                        <h3>Previous Approaches Failed</h3>
                        <table className="failure-table">
                            <thead>
                                <tr>
                                    <th>Approach</th>
                                    <th>Failure Mode</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>VACA-type (LSTM/RNN)</td>
                                    <td>Confounding by indication</td>
                                </tr>
                                <tr>
                                    <td>Causal Discovery</td>
                                    <td>Structural instability</td>
                                </tr>
                                <tr>
                                    <td>Standard RL</td>
                                    <td>Unsafe exploration</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Solution Teaser */}
                <div className="solution-teaser">
                    <div className="teaser-content">
                        <h3>The AEGIS 3.0 Solution</h3>
                        <p>
                            A <strong>Grey-Box architecture</strong> that embeds mechanistic physiological priors
                            while learning patient-specific deviations. Safety through <strong>formal verification</strong>
                            that decouples learning from constraint enforcement. Causal validity through
                            <strong> design-based identification</strong>.
                        </p>
                    </div>
                    <a href="#architecture" className="btn btn-primary">
                        See the Architecture
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default ProblemStatement;
