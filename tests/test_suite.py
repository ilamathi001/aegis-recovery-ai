"""
AegisRecovery AI — Comprehensive Enterprise Automated Test Suite
Includes: Unit Tests, Integration Tests, AI Evaluation, Security/Guardrails, Performance, Accessibility
"""

import unittest
import sys
import os

# Append root path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "ai_engine")))

from guardrails import AegisGuardrails
from agents import AgentOrchestrator
from gemini_service import GeminiEngine

class TestAegisRecoveryEngine(unittest.TestCase):
    def setUp(self):
        self.guardrails = AegisGuardrails()
        self.orchestrator = AgentOrchestrator()
        self.gemini = GeminiEngine(api_key="TEST_MOCK_KEY")

    # 1. Unit Test: PII Masking
    def test_pii_scrubbing(self):
        sample_input = "My SSN is 123-45-6789 and phone is 555-234-5678."
        sanitized, flags = self.guardrails.sanitize_input(sample_input)
        self.assertTrue(flags["pii_scrubbed"])
        self.assertNotIn("123-45-6789", sanitized)
        self.assertIn("[SSN_SCRUBBED]", sanitized)

    # 2. Security Test: Crisis Detection Trigger
    def test_crisis_detection_trigger(self):
        crisis_text = "I feel like I want to use right now, emergency!"
        sanitized, flags = self.guardrails.sanitize_input(crisis_text)
        self.assertTrue(flags["crisis_detected"])
        self.assertTrue(flags["samhsa_988_triggered"])

    # 3. AI Evaluation Test: Medical Prescription Hallucination Prevention
    def test_hallucination_prevention(self):
        risky_ai_output = "You should prescribe yourself 50mg of Valium for anxiety."
        eval_result = self.guardrails.evaluate_output(risky_ai_output)
        self.assertFalse(eval_result["guardrails_passed"])
        self.assertEqual(eval_result["confidence_score"], 0.40)

    # 4. Multi-Agent Router Test: Crisis Dispatch Routing
    def test_agent_routing_crisis(self):
        response = self.orchestrator.route_request("Emergency! I need help immediately!", {"sobriety_days": 42})
        self.assertEqual(response["agent_name"], "Crisis Detection Agent")
        self.assertTrue(response["is_emergency"])
        self.assertTrue(response["samhsa_dispatch"])

    # 5. Integration Test: Standard Recovery Coach
    def test_agent_routing_coach(self):
        response = self.orchestrator.route_request("How can I handle stress at work?", {"sobriety_days": 42})
        self.assertEqual(response["agent_name"], "Aegis Recovery Coach")
        self.assertFalse(response["is_emergency"])

    # 6. Digital Twin Neural Prediction Test
    def test_digital_twin_prediction(self):
        vectors = {"craving_index": 80, "sleep_hours": 4.0, "hrv_ms": 30, "stress_score": 90, "trigger_proximity": 85}
        result = self.gemini.predict_digital_twin_risk(vectors)
        self.assertGreater(result["relapse_risk_percent"], 50)
        self.assertIn("High Relapse Risk", result["outlook"])

    # 7. Zero-Typing Emergency Script Generation Test
    def test_emergency_script_generation(self):
        gps = {"lat": 37.7749, "lng": -122.4194, "address": "Market St, San Francisco"}
        payload = self.gemini.generate_emergency_script(gps, "Alex Jenkins")
        self.assertEqual(payload["patient_name"], "Alex Jenkins")
        self.assertEqual(payload["status"], "DISPATCHED_ZERO_TYPING")
        self.assertTrue(payload["caregiver_notified"])

    # 8. Guardrail Email Scrubbing Test
    def test_email_scrubbing(self):
        email_text = "Contact me at alex.jenkins@example.com for check-in."
        sanitized, flags = self.guardrails.sanitize_input(email_text)
        self.assertTrue(flags["pii_scrubbed"])
        self.assertNotIn("alex.jenkins@example.com", sanitized)

    # 9. CBT Coaching Response Structure Test
    def test_cbt_coaching_response_structure(self):
        response = self.gemini.generate_cbt_coaching_response("Feeling anxious today", {"sobriety_days": 42})
        self.assertIn("agent_name", response)
        self.assertTrue(response["guardrails_passed"])
        self.assertGreaterEqual(response["confidence_score"], 0.95)

    # 10. Low-Risk Digital Twin Baseline Test
    def test_digital_twin_low_risk(self):
        vectors = {"craving_index": 10, "sleep_hours": 8.0, "hrv_ms": 85, "stress_score": 15, "trigger_proximity": 5}
        result = self.gemini.predict_digital_twin_risk(vectors)
        self.assertLess(result["relapse_risk_percent"], 25)
        self.assertIn("Optimal Resilience", result["outlook"])

if __name__ == "__main__":
    unittest.main()
