EVA_MODE=live cargo run
EVA_MODE=live EVA_SCENARIO=ECLIPSE EVA_WARMUP_SECS=0 cargo run -- --live-attack
EVA_MODE=live EVA_SCENARIO=RPC_FLOODING EVA_WARMUP_SECS=0 cargo run -- --live-attack
python -m uvicorn ml.backend.main:app --host 0.0.0.0 --port 8080 --reload


python -m py_compile agentic/detection/hypothesis_agent.py
python -m py_compile agentic/confirmation/confirmation_agent.py
python -m py_compile agentic/orchestrator/agent_orchestrator.py
python -m py_compile agentic/orchestrator/workflow_state.py



kurtosis enclave stop eva-ethereum


kurtosis enclave ls


cd ~/Downloads/EVA_ethereum


kurtosis run github.com/ethpandaops/ethereum-package \
  --args-file ethereum-network/kurtosis/network_params.yaml