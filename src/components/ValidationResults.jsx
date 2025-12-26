import './ValidationResults.css';

const layerResults = [
    {
        layer: 'Layer 1: Semantic Sensorium',
        tests: '6/6',
        rate: '100%',
        metrics: [
            { name: 'F1-Score', value: '0.90', target: '≥0.77' },
            { name: 'Entropy ρ', value: '0.776', target: '≥0.60' },
            { name: 'Bias Reduction', value: '66.6%', target: '≥30%' },
        ],
    },
    {
        layer: 'Layer 2: Digital Twin',
        tests: '4/4',
        rate: '100%',
        metrics: [
            { name: 'Variance Reduction', value: '18.6%', target: '≥10%' },
            { name: 'Q Adaptation', value: '10x', target: '≥1.01x' },
            { name: 'Violations', value: '0', target: '0' },
        ],
    },
    {
        layer: 'Layer 3: Causal Engine',
        tests: '4/4',
        rate: '100%',
        metrics: [
            { name: 'ψ₀ RMSE', value: '0.021', target: '≤0.10' },
            { name: 'Coverage', value: '99.2%', target: '≥93%' },
            { name: 'Bias Reduction', value: '75.7%', target: '≥30%' },
        ],
    },
    {
        layer: 'Layer 4: Decision Engine',
        tests: '4/4',
        rate: '100%',
        metrics: [
            { name: 'Variance Ratio', value: '0.01-0.51', target: '<1.0' },
            { name: 'Regret Slope', value: '0.515', target: '0.4-0.6' },
            { name: 'CF Ratio', value: '0.016', target: '<1.0' },
        ],
    },
    {
        layer: 'Layer 5: Safety Supervisor',
        tests: '5/5',
        rate: '100%',
        metrics: [
            { name: 'Tier Accuracy', value: '100%', target: '100%' },
            { name: 'Latency', value: '0.002ms', target: '<500ms' },
            { name: 'Violations', value: '0%', target: '≤1%' },
        ],
    },
];

const clinicalMetrics = [
    { metric: 'Time in Range (70-180)', result: '73.1%', target: '≥70%', status: 'pass' },
    { metric: 'Severe Hypoglycemia (<54)', result: '0.0%', target: '<1%', status: 'pass' },
    { metric: 'Severe Hyperglycemia (>250)', result: '0.0%', target: '<5%', status: 'pass' },
    { metric: 'Seldonian Violations', result: '0.0%', target: '≤1%', status: 'pass' },
];

function ValidationResults() {
    return (
        <div className="validation section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Experimental Results</span>
                    <h2 className="section-title">Validation Results</h2>
                    <p className="section-subtitle">
                        Comprehensive in-silico validation using the FDA-accepted UVA/Padova Type 1 Diabetes Simulator
                    </p>
                </div>

                {/* Overall Summary */}
                <div className="summary-banner">
                    <div className="summary-stat main">
                        <span className="stat-value">28/28</span>
                        <span className="stat-label">Tests Passed</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-stat">
                        <span className="stat-value">100%</span>
                        <span className="stat-label">Pass Rate</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-stat">
                        <span className="stat-value">0%</span>
                        <span className="stat-label">Safety Violations</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-stat">
                        <span className="stat-value">30</span>
                        <span className="stat-label">Virtual Patients</span>
                    </div>
                </div>

                {/* Layer Results Grid */}
                <h3 className="subsection-title">Layer-by-Layer Validation</h3>
                <div className="layer-results-grid">
                    {layerResults.map((layer, index) => (
                        <div key={index} className="layer-result-card">
                            <div className="result-header">
                                <h4>{layer.layer}</h4>
                                <div className="result-badge success">{layer.tests} ✓</div>
                            </div>
                            <div className="result-metrics">
                                {layer.metrics.map((metric, i) => (
                                    <div key={i} className="metric-row">
                                        <span className="metric-name">{metric.name}</span>
                                        <span className="metric-value">{metric.value}</span>
                                        <span className="metric-target">{metric.target}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Clinical Metrics Table */}
                <h3 className="subsection-title">Clinical Performance</h3>
                <div className="clinical-table-wrapper">
                    <table className="clinical-table">
                        <thead>
                            <tr>
                                <th>Metric</th>
                                <th>Result</th>
                                <th>Target</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clinicalMetrics.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.metric}</td>
                                    <td className="mono">{row.result}</td>
                                    <td className="mono muted">{row.target}</td>
                                    <td>
                                        <span className={`status-badge ${row.status}`}>
                                            {row.status === 'pass' ? '✓ PASS' : '✗ FAIL'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Safety Highlight */}
                <div className="safety-highlight">
                    <div className="highlight-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                            <polyline points="9 12 11 14 15 10"></polyline>
                        </svg>
                    </div>
                    <div className="highlight-content">
                        <h4>Key Safety Finding</h4>
                        <p>
                            The system achieves <strong>zero severe hypoglycemia events</strong> and
                            <strong> zero Seldonian constraint violations</strong>, demonstrating the
                            effectiveness of the hierarchical safety architecture.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ValidationResults;
