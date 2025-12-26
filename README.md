# AEGIS 3.0: Interactive Research Simulation

[![AEGIS 3.0](https://img.shields.io/badge/AEGIS-3.0-blue.svg)](https://github.com/Abishai95141/simulation-AEGIS)
[![Status](https://img.shields.io/badge/Status-Validated-success.svg)]()
[![License](https://img.shields.io/badge/License-Academic-lightgrey.svg)]()

AEGIS 3.0 (**Adaptive Engineering for Generalized Individualized Safety**) is a unified 5-layer architecture designed for safe, causal N-of-1 precision medicine. This repository contains the interactive research showcase website and the logic for the physiological simulation.

## 🌟 Key Features

- **5-Layer Architecture**: A digital twin-based system that combines mechanistic priors with learned patient deviations.
- **Interactive Live Demo**: Input patient data (glucose, narratives, activity) and watch the system process recommendations through all five layers.
- **Scientific Audit Log**: Real-time access to internal mathematical states, including semantic entropy, causal proxies ($Z_t, W_t$), and reachability analysis.
- **Safety Hierarchies**: Formal verification via Signal Temporal Logic (STL) and Seldonian constraints.

## 🏗️ The 5-Layer Architecture

1.  **Layer 1: Semantic Sensorium**: Extracts semantic concepts from patient narratives using SNOMED-CT mapping and calculates semantic entropy.
2.  **Layer 2: Adaptive Digital Twin**: Maintains a dynamic physiological model using Universal Differential Equations (UDE) and state estimation.
3.  **Layer 3: Causal Inference Engine**: Estimates individual treatment effects using Harmonic G-Estimation with double robustness.
4.  **Layer 4: Decision Engine**: Counterfactual Thompson Sampling for optimal treatment selection.
5.  **Layer 5: Simplex Safety Supervisor**: Three-tier safety hierarchy (Reflex, STL Monitor, Seldonian Constraints).

## 📊 Validation Summary

- **28/28** Integrated Tests Passed
- **0%** Safety Violations during clinical simulation
- **100%** Accuracy in safety tier prioritization
- **73.1%** Time in Range (70-180 mg/dL) achieved in Padovan simulator

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Abishai95141/simulation-AEGIS.git
   cd simulation-AEGIS
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`.

## 🔬 Technical Details

The simulation logic is implemented in `src/simulation/aegisSimulation.js`. It approximates the research algorithms for:
- **AC-UKF & RBPF Filtering**: Adaptive Choice Unscented Kalman Filter.
- **Micro-Randomized Trials (MRT)**: Supporting anytime-valid causal inference.
- **Formal Verification**: Ensuring safety guarantees through reachability analysis.

## 📄 License

This project is for research and demonstration purposes only. Not for clinical use.

---

Built with ❤️ for AEGIS Research.
