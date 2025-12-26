import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="footer-logo">AEGIS 3.0</span>
                        <p>
                            Adaptive Engineering for Generalized Individualized Safety
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-section">
                            <h5>Navigation</h5>
                            <a href="#hero">Home</a>
                            <a href="#problem">Challenge</a>
                            <a href="#architecture">Architecture</a>
                            <a href="#validation">Results</a>
                            <a href="#demo">Live Demo</a>
                        </div>

                        <div className="footer-section">
                            <h5>Key Concepts</h5>
                            <span>N-of-1 Trials</span>
                            <span>Causal Inference</span>
                            <span>Digital Twins</span>
                            <span>Safe Reinforcement Learning</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        Research Demonstration Website • Built with React
                    </p>
                    <p className="footer-disclaimer">
                        This is a simplified demonstration. Not for clinical use.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
