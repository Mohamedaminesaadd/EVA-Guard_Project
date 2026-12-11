# 🛡️ EVA-Guard
### Intelligent AI-Powered Security Monitoring for Ethereum Networks

<p align="center">
  <strong>Detect. Analyze. Investigate. Protect.</strong>
</p>

<p align="center">
  An intelligent cybersecurity monitoring platform combining Rust-based telemetry collection, Machine Learning threat detection, and AI-powered incident investigation to detect suspicious behavior across Ethereum nodes.
</p>

---

## 📌 Overview

**EVA-Guard** (Ethereum Validator and Attack Guard) is an intelligent security monitoring platform designed to detect and investigate potential attacks targeting Ethereum infrastructure.

The system continuously monitors Ethereum execution and consensus-layer components, collects operational and network telemetry, and applies Machine Learning models to identify abnormal behavior.

When suspicious activity is detected, an AI-powered multi-agent investigation workflow analyzes the incident, generates hypotheses, validates evidence, and produces a structured investigation report.

The platform combines three complementary approaches:

- **Real-time monitoring:** A high-performance monitoring engine developed in Rust.
- **Intelligent detection:** Machine Learning models for identifying normal and malicious network behavior.
- **AI investigation:** Autonomous agents that investigate and validate detected security incidents.

## 🎯 Key Features

- **Multi-node Ethereum monitoring:** Monitor multiple Ethereum nodes simultaneously.
- **Execution-layer monitoring:** Collect Geth RPC, blockchain, transaction, and peer-to-peer metrics.
- **Consensus-layer monitoring:** Monitor Beacon Chain, Lighthouse, and validator activity.
- **System monitoring:** Collect CPU, memory, network, and container metrics.
- **Real-time telemetry collection:** Periodically collect and store structured observations.
- **Machine Learning detection:** Classify network behavior into NORMAL, ECLIPSE, and RPC_FLOODING.
- **Live attack simulation:** Evaluate detection capabilities under controlled attack scenarios.
- **AI-powered investigation:** Use specialized agents to analyze suspicious incidents.
- **Evidence-based validation:** Validate AI-generated hypotheses before producing a final verdict.
- **Investigation reports:** Generate structured reports containing evidence, reasoning, and investigation history.
- **Interactive dashboard:** Visualize nodes, metrics, predictions, alerts, and investigation results.

## 🏗️ Architecture

EVA-Guard follows a modular architecture composed of four main layers.

```mermaid
flowchart TB
    subgraph ETH["Ethereum Infrastructure"]
        G["Geth Execution Clients"]
        B["Beacon Nodes"]
        V["Validator Clients"]
        S["System and Container Metrics"]
    end

    subgraph MON["Monitoring Layer - Rust"]
        C["Telemetry Collectors"]
        N["Node Manager"]
        SC["Monitoring Scheduler"]
        ST["JSONL Storage"]
        C --> N --> SC --> ST
    end

    subgraph ML["Machine Learning Layer"]
        FB["Feature Builder"]
        P["ML Predictor"]
        CL["Threat Classification"]
        FB --> P --> CL
    end

    subgraph AI["AI Investigation Layer"]
        H["Hypothesis Agent"]
        VAL["Hypothesis Validation"]
        CONF["Confirmation Agent"]
        REP["Investigation Report"]
        H --> VAL --> CONF --> REP
    end

    subgraph APP["Application Layer"]
        API["FastAPI Backend"]
        UI["Angular Dashboard"]
    end

    ETH --> MON
    ST --> FB
    CL --> API
    API --> AI
    AI --> API
    API --> UI
```

### 1. Monitoring Engine — Rust

The monitoring engine is responsible for collecting telemetry from Ethereum infrastructure.

It communicates with configured Ethereum nodes and collects metrics from:

- Geth execution clients.
- Beacon nodes.
- Validator clients.
- Operating system resources.
- Docker containers.

Collected observations are serialized into JSON Lines (JSONL) files for subsequent processing.

**Technologies:** Rust, Tokio, Reqwest, Serde, Docker API.

### 2. Machine Learning Detection

The ML layer processes collected observations and extracts relevant features for threat detection.

The pipeline includes:

1. Loading and preprocessing telemetry datasets.
2. Feature engineering and temporal feature extraction.
3. Model training and evaluation.
4. Real-time inference using collected observations.
5. Prediction generation with confidence scores.

**Supported classification classes:**

| Class | Description |
|---|---|
| NORMAL | Normal Ethereum node behavior |
| ECLIPSE | Suspicious peer isolation behavior |
| RPC_FLOODING | Abnormal RPC request activity |

The repository includes offline evaluation results with the following reported metrics:

| Metric | Score |
|---|---:|
| Accuracy | 95.56% |
| Macro Precision | 95.69% |
| Macro Recall | 95.56% |
| Macro F1-score | 95.55% |

*These are offline test-set evaluation results, not guaranteed live detection performance.*

### 3. AI-Powered Investigation — Multi-Agent System

EVA-Guard integrates an AI-powered investigation workflow orchestrated with LangGraph.

The workflow contains specialized agents:

**Hypothesis Agent**
- Receives a suspicious incident.
- Analyzes the available observations.
- Develops a potential attack hypothesis.
- Provides supporting reasoning.

**Hypothesis Validation**
- Checks incident consistency.
- Verifies the predicted attack type.
- Validates the generated hypothesis structure.

**Confirmation Agent**
- Examines the hypothesis and available evidence.
- Evaluates whether the suspected attack is supported.
- Produces a structured confirmation verdict.

**Investigation Report**
- Aggregates investigation results.
- Records agent execution history.
- Includes the final verdict, evidence, and errors when applicable.

The investigation workflow supports the following outcomes:

- `CONFIRMED`
- `REJECTED`
- `INCONCLUSIVE`

AI investigations are triggered after consecutive ML detections and a configured cooldown period to reduce unnecessary agent executions.

### 4. Backend and Frontend

**Backend — FastAPI**

The backend connects the monitoring data, ML inference, and AI investigation components.

It provides REST API endpoints for:

- Node monitoring.
- Latest predictions.
- Prediction history.
- Alerts and incidents.
- Dashboard statistics.
- AI investigation results.
- System health and status.

**Frontend — Angular**

The dashboard provides an interactive interface for:

- Monitoring Ethereum nodes.
- Visualizing system and network metrics.
- Tracking threat predictions.
- Exploring alerts and incidents.
- Reviewing AI investigation reports.
- Analyzing ML performance.

---

## 🧰 Technology Stack

| Component | Technologies |
|---|---|
| Monitoring Engine | Rust, Tokio, Reqwest |
| Ethereum Infrastructure | Geth, Lighthouse, Ethereum clients |
| Blockchain Network | Kurtosis, Docker |
| Machine Learning | Python, Scikit-learn, XGBoost |
| Data Processing | Pandas, NumPy |
| AI Agents | LangChain, LangGraph, Ollama |
| Embeddings | Hugging Face, Sentence Transformers |
| Vector Database | ChromaDB |
| Backend | FastAPI, Pydantic, Uvicorn |
| Frontend | Angular, TypeScript, RxJS |
| Visualization | Apache ECharts |
| Storage | JSONL, local files |

## 📂 Project Structure

```text
EVA-Guard_Project/
│
├── agentic/
│   ├── detection/
│   │   ├── hypothesis_agent.py
│   │   └── prompts.py
│   │
│   ├── confirmation/
│   │   ├── confirmation_agent.py
│   │   └── prompts.py
│   │
│   ├── orchestrator/
│   │   ├── agent_orchestrator.py
│   │   └── workflow_state.py
│   │
│   └── schemas/
│
├── datasets/
│   ├── normal.jsonl
│   ├── eclipse.jsonl
│   └── rpc_flooding.jsonl
│
├── ethereum-network/
│   ├── configs/
│   └── kurtosis/
│
├── frontend/
│   └── src/
│       └── app/
│
├── ml/
│   ├── backend/
│   │   ├── main.py
│   │   ├── feature_builder.py
│   │   ├── predictor.py
│   │   └── observation_aggregator.py
│   │
│   ├── models/
│   ├── src/
│   ├── data/
│   └── results/
│
├── monitoring-rust/
│   ├── config/
│   │   └── nodes.toml
│   │
│   ├── src/
│   │   ├── collectors/
│   │   ├── clients/
│   │   ├── monitoring/
│   │   ├── models/
│   │   └── storage/
│   │
│   └── Cargo.toml
│
├── doc/
├── tests/
├── docker-compose.yml
├── requirements.txt
├── requirements-agentic.txt
└── start_live.sh
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Python 3.10+
- Rust and Cargo
- Node.js and npm
- Docker and Docker Compose
- Ollama (for local LLM inference)
- Kurtosis CLI (for Ethereum network deployment)

### 1. Clone the Repository

```bash
git clone https://github.com/Mohamedaminesaadd/EVA-Guard_Project.git

cd EVA-Guard_Project
```

### 2. Set Up Python Environment

```bash
python3 -m venv .venv

source .venv/bin/activate

pip install --upgrade pip

pip install -r requirements.txt

pip install -r requirements-agentic.txt
```

### 3. Build the Rust Monitoring Engine

```bash
cd monitoring-rust

cargo build --release

cd ..
```

Configure the Ethereum node endpoints in:

```text
monitoring-rust/config/nodes.toml
```

Make sure the configured endpoints correspond to your running Ethereum infrastructure.

### 4. Start the Ethereum Infrastructure

The repository provides a Docker Compose configuration for launching development Geth nodes:

```bash
docker compose up -d
```

For the multi-client Ethereum test network, use the provided Kurtosis configuration:

```bash
kurtosis run github.com/ethpandaops/ethereum-package \
  --args-file ethereum-network/kurtosis/network_params.yaml
```

Update the node endpoint configuration according to the deployed network.

### 5. Start the FastAPI Backend

From the project root:

```bash
source .venv/bin/activate

python -m uvicorn ml.backend.main:app \
  --host 0.0.0.0 \
  --port 8080 \
  --reload
```

Backend API:

```text
http://localhost:8080
```

### 6. Start the Angular Dashboard

Open another terminal:

```bash
cd frontend

npm install

npm start
```

Dashboard:

```text
http://localhost:4200
```

### 7. Run Live Monitoring and Detection

Make sure the Python environment, trained model, and Ethereum nodes are ready.

From the project root:

```bash
chmod +x start_live.sh

./start_live.sh
```

To display only attack alerts:

```bash
ONLY_ALERTS=1 ./start_live.sh
```

To select another available trained model:

```bash
MODEL=xgboost ./start_live.sh
```

Press `Ctrl+C` to stop the monitoring session gracefully.

---

## 🧪 Attack Scenarios and Datasets

EVA-Guard supports controlled experiments using three scenarios:

| Scenario | Purpose |
|---|---|
| NORMAL | Establish baseline node behavior |
| ECLIPSE | Evaluate detection of peer isolation behavior |
| RPC_FLOODING | Evaluate detection of abnormal RPC activity |

The datasets are stored in JSONL format and can be used for feature engineering, model training, and evaluation.

Live attack simulation and training scenarios are available through the Rust monitoring engine.

## 📊 Monitoring Outputs

The monitoring and detection pipeline produces structured data:

- `normal.jsonl` — live telemetry observations.
- `collector.log` — Rust collector execution logs.
- `predictions.jsonl` — ML prediction results.
- `investigation_reports.jsonl` — AI investigation reports.
- `archive/` — archived monitoring sessions.

The actual output directory can be configured using `EVA_DATA_DIR`.

## 🔐 Security Considerations

EVA-Guard is designed as a defensive security monitoring and research platform.

For safe deployment:

- Run experiments only on authorized Ethereum infrastructure.
- Restrict access to RPC endpoints.
- Avoid exposing development RPC interfaces to public networks.
- Secure API credentials and configuration files.
- Review AI-generated conclusions against collected evidence.
- Treat ML predictions as indicators requiring investigation, not absolute proof of an attack.

## 🚀 Future Improvements

Potential development directions include:

- Distributed monitoring across multiple Ethereum environments.
- Advanced behavioral anomaly detection.
- Improved temporal and graph-based feature engineering.
- Collaborative threat intelligence between monitoring nodes.
- Enhanced AI investigation and evidence correlation.
- Automated incident response with human approval.
- More comprehensive model benchmarking and explainability.

## 👨‍💻 Author

**Mohamed Amine Saad**

Computer Engineering Student  
ENIS — National Engineering School of Sfax, Tunisia

GitHub: [@Mohamedaminesaadd](https://github.com/Mohamedaminesaadd)

Project: [EVA-Guard](https://github.com/Mohamedaminesaadd/EVA-Guard_Project)

---

<p align="center">
  <strong>EVA-Guard — Intelligent Security Monitoring for Ethereum Networks</strong>
</p>
