
import asyncio
import json
import logging

from datetime import datetime, timezone

from agentic.schemas import Incident, AttackType
from agentic.orchestrator import AgentOrchestrator


# ==========================================
# LOGGING
# ==========================================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s"
)

logger = logging.getLogger("EVA-GUARD-TEST")


# ==========================================
# TEST INCIDENT
# ==========================================

def create_test_incident():

    return Incident(
        incident_id="TEST-ORCH-001",
        node_id="node1",

        attack_type=AttackType.RPC_FLOODING,

        ml_prediction="RPC_FLOODING",
        ml_confidence=0.96,

        probabilities={
            "NORMAL": 0.01,
            "ECLIPSE": 0.03,
            "RPC_FLOODING": 0.96
        },

        prediction_timestamp=datetime.now(timezone.utc),

        observation_snapshot={
            "geth_rpc_requests_per_sec": 1500,
            "geth_rpc_latency_ms": 850,
            "geth_rpc_failed_requests_total": 250,
            "system_cpu_usage_percent": 85,
            "system_tcp_established_connections": 450
        }
    )


# ==========================================
# DISPLAY REPORT
# ==========================================

def display_report(report):

    print("\n")
    print("=" * 60)
    print("          EVA-GUARD FINAL INVESTIGATION REPORT")
    print("=" * 60)

    print("\n[INCIDENT]")
    print("Incident ID:", report["incident_id"])
    print("Node:", report["node_id"])
    print("Attack:", report["attack_type"])

    print("\n[ML PREDICTION]")
    print("Prediction:", report["ml_prediction"])
    print("Confidence:", report["ml_confidence"])

    print("\n[INVESTIGATION]")
    print("Status:", report["investigation_status"])
    print("Final verdict:", report["final_verdict"])

    # ======================================
    # HYPOTHESIS AGENT
    # ======================================

    hypothesis = report.get("hypothesis")

    print("\n[HYPOTHESIS AGENT]")

    if hypothesis:

        print(
            "Attack hypothesis:",
            hypothesis.get("attack_hypothesis")
        )

        print(
            "Reasoning:",
            hypothesis.get("reasoning")
        )

        print(
            "Supporting evidence:",
            len(hypothesis.get("supporting_evidence", []))
        )

        print(
            "Contradicting evidence:",
            len(hypothesis.get("contradicting_evidence", []))
        )

    else:
        print("Hypothesis generation failed.")

    # ======================================
    # CONFIRMATION AGENT
    # ======================================

    confirmation = report.get("confirmation")

    print("\n[CONFIRMATION AGENT]")

    if confirmation:

        print("Verdict:", confirmation.get("verdict"))

        print(
            "Confidence:",
            confirmation.get("confidence")
        )

        print(
            "Reasoning:",
            confirmation.get("reasoning")
        )

        print(
            "Supporting evidence:",
            len(confirmation.get("supporting_evidence", []))
        )

        print(
            "Contradicting evidence:",
            len(confirmation.get("contradicting_evidence", []))
        )

        print(
            "RAG sources:",
            len(confirmation.get("rag_sources", []))
        )

        print("\nRecommendations:")

        for recommendation in confirmation.get(
            "recommendations", []
        ):
            print("-", recommendation)

    else:
        print("Confirmation Agent was not executed successfully.")

    # ======================================
    # WORKFLOW HISTORY
    # ======================================

    print("\n[WORKFLOW HISTORY]")

    for step in report.get("history", []):

        print(
            f"{step['step']} -> {step['status']}"
        )

        if step.get("details"):
            print("   Details:", step["details"])

    # ======================================
    # ERRORS
    # ======================================

    if report.get("error"):

        print("\n[ERROR]")
        print(report["error"])

    print("\n" + "=" * 60)


# ==========================================
# MAIN TEST
# ==========================================

async def main():

    print("\nStarting EVA-Guard integration test...")

    incident = create_test_incident()

    print("\nTest incident created:")
    print("ID:", incident.incident_id)
    print("Attack:", incident.attack_type.value)
    print("ML confidence:", incident.ml_confidence)

    try:

        # Initialize orchestrator
        print("\nInitializing Agent Orchestrator...")

        orchestrator = AgentOrchestrator(
            max_retries=1
        )

        print("[OK] Orchestrator initialized.")

        # Run investigation
        print("\nStarting investigation...")

        report = await orchestrator.run_investigation(
            incident
        )

        # Display report
        display_report(report)

        # Save report
        output_path = "tests/test_investigation_report.json"

        with open(output_path, "w", encoding="utf-8") as file:

            json.dump(
                report,
                file,
                indent=4,
                ensure_ascii=False,
                default=str
            )

        print("\n[OK] Report saved to:", output_path)

        # Final status
        if report["investigation_status"] == "COMPLETED":

            print("\n[SUCCESS] Both agents completed the workflow.")

        elif report["investigation_status"] == "PARTIAL":

            print("\n[WARNING] Only part of the workflow completed.")

        else:

            print("\n[FAILED] Investigation failed.")

    except Exception as exc:

        logger.exception("Integration test failed: %s", exc)


# ==========================================
# ENTRY POINT
# ==========================================

if __name__ == "__main__":

    asyncio.run(main())
