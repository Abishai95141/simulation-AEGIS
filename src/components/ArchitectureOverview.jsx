import './ArchitectureOverview.css';

const layers = [
    {
        id: 1,
        name: 'Semantic Sensorium',
        shortName: 'L1',
        color: '#3b82f6',
        description: 'Extracts semantic concepts from patient narratives using SNOMED-CT mapping. Identifies treatment and outcome proxies for causal inference.',
        components: ['Ontology-Constrained Extraction', 'Semantic Entropy Filter', 'Causal Role Classification'],
        input: 'Raw Data: Wearables, CGM, Surveys, Diaries',
        output: 'Structured observations (Sₜ, Yₜ) and proxies (Zₜ, Wₜ)',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
        ),
    },
    {
        id: 2,
        name: 'Adaptive Digital Twin',
        shortName: 'L2',
        color: '#8b5cf6',
        description: 'Maintains a dynamic physiological model using Universal Differential Equations. Combines mechanistic priors with neural network residuals.',
        components: ['UDE: dx/dt = f_mech + f_NN', 'AC-UKF ↔ RBPF Switching', 'Constraint Projection'],
        input: 'State estimates x̂ₜ with uncertainty Pₜ',
        output: 'Glucose trajectory predictions',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
        ),
    },
    {
        id: 3,
        name: 'Causal Inference Engine',
        shortName: 'L3',
        color: '#ec4899',
        description: 'Estimates individual treatment effects using Harmonic G-Estimation with circadian modulation. Double robustness and proximal adjustment for unmeasured confounding.',
        components: ['Harmonic G-Estimation', 'Proximal Adjustment', 'Martingale Confidence Sequences'],
        input: 'Treatment effect estimates τ(Sₜ)',
        output: 'Causal effect with confidence bounds',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
        ),
    },
    {
        id: 4,
        name: 'Decision Engine',
        shortName: 'L4',
        color: '#f59e0b',
        description: 'Counterfactual Thompson Sampling for treatment selection. Action-centered reward decomposition for variance reduction.',
        components: ['Action-Centered Bandits', 'Posterior Sampling', 'Counterfactual Updates'],
        input: 'Proposed action Aₜᵖʳᵒᵖᵒˢᵉᵈ',
        output: 'Optimal action recommendation',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
        ),
    },
    {
        id: 5,
        name: 'Simplex Safety Supervisor',
        shortName: 'L5',
        color: '#22c55e',
        description: 'Three-tier safety hierarchy with formal verification. Reflex controller, STL monitoring, and Seldonian constraints with cold-start relaxation.',
        components: ['Reflex Controller', 'STL Monitor (Reachability)', 'Seldonian Constraints'],
        input: 'Safety-certified action Aₜˢᵃᶠᵉ',
        output: 'Final verified treatment',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
            </svg>
        ),
    },
];

function ArchitectureOverview() {
    return (
        <div className="architecture section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">System Design</span>
                    <h2 className="section-title">Five-Layer Architecture</h2>
                    <p className="section-subtitle">
                        AEGIS 3.0 comprises five integrated layers, each addressing a distinct functional requirement
                        while maintaining bidirectional information flow.
                    </p>
                </div>

                {/* Design Principles */}
                <div className="principles-grid">
                    <div className="principle">
                        <div className="principle-number">01</div>
                        <h4>Grey-Box Integration</h4>
                        <p>Mechanistic priors + learned patient-specific deviations</p>
                    </div>
                    <div className="principle">
                        <div className="principle-number">02</div>
                        <h4>Separation of Learning and Safety</h4>
                        <p>Independent safety supervisor can override any decision</p>
                    </div>
                    <div className="principle">
                        <div className="principle-number">03</div>
                        <h4>Design-Based Causal Identification</h4>
                        <p>Micro-randomization enables causal inference by design</p>
                    </div>
                    <div className="principle">
                        <div className="principle-number">04</div>
                        <h4>Hierarchical Information Transfer</h4>
                        <p>Population knowledge constrains initial behavior</p>
                    </div>
                </div>

                {/* Layer Stack */}
                <div className="layer-stack">
                    {layers.map((layer, index) => (
                        <div
                            key={layer.id}
                            className="layer-card"
                            style={{ '--layer-color': layer.color }}
                        >
                            <div className="layer-header">
                                <div className="layer-badge" style={{ background: layer.color }}>
                                    {layer.shortName}
                                </div>
                                <div className="layer-icon">{layer.icon}</div>
                                <div className="layer-title">
                                    <h3>{layer.name}</h3>
                                    <p>{layer.description}</p>
                                </div>
                            </div>

                            <div className="layer-body">
                                <div className="layer-components">
                                    <span className="label">Components</span>
                                    <div className="component-tags">
                                        {layer.components.map((comp, i) => (
                                            <span key={i} className="component-tag">{comp}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="layer-flow">
                                    <div className="flow-item">
                                        <span className="label">Output</span>
                                        <code>{layer.output}</code>
                                    </div>
                                </div>
                            </div>

                            {index < layers.length - 1 && (
                                <div className="layer-connector">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="12" y1="5" x2="12" y2="19"></line>
                                        <polyline points="19 12 12 19 5 12"></polyline>
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Data Flow Legend */}
                <div className="flow-legend">
                    <div className="legend-item">
                        <div className="legend-arrow up">↑</div>
                        <span>Upward (Inference): Data flows from sensors to decisions</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-arrow down">↓</div>
                        <span>Downward (Control): Safety constraints and randomization probabilities</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ArchitectureOverview;
