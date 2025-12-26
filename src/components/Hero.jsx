import './Hero.css';

function Hero() {
    return (
        <div className="hero">
            <div className="hero-container">
                <div className="hero-badge">
                    <span className="badge-dot"></span>
                    Research Project
                </div>

                <h1 className="hero-title">
                    <span className="title-main">AEGIS 3.0</span>
                    <span className="title-sub">Adaptive Engineering for Generalized Individualized Safety</span>
                </h1>

                <p className="hero-tagline">
                    A Unified Architecture for Safe, Causal N-of-1 Precision Medicine
                </p>

                <p className="hero-description">
                    Bridging the gap between population-level evidence and individual therapeutic response
                    through <strong>causal inference</strong>, <strong>Bayesian state estimation</strong>,
                    and <strong>formal verification</strong>.
                </p>

                <div className="hero-stats">
                    <div className="stat">
                        <span className="stat-value">5</span>
                        <span className="stat-label">Integrated Layers</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">28/28</span>
                        <span className="stat-label">Tests Passed</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">0%</span>
                        <span className="stat-label">Safety Violations</span>
                    </div>
                    <div className="stat">
                        <span className="stat-value">73.1%</span>
                        <span className="stat-label">Time in Range</span>
                    </div>
                </div>

                <div className="hero-actions">
                    <a href="#demo" className="btn btn-primary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        Try Live Demo
                    </a>
                    <a href="#architecture" className="btn btn-secondary">
                        Explore Architecture
                    </a>
                </div>

                <div className="hero-keywords">
                    <span className="keyword">N-of-1 Trials</span>
                    <span className="keyword">Causal Inference</span>
                    <span className="keyword">Digital Twins</span>
                    <span className="keyword">Safe RL</span>
                    <span className="keyword">Precision Medicine</span>
                </div>
            </div>

            <div className="hero-gradient"></div>
        </div>
    );
}

export default Hero;
