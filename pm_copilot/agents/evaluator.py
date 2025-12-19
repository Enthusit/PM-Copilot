import json
from utils.llm_client import call_llm
from utils.json_validator import validate_evaluator_json
from agents.prompts.evaluator_prompt import EVALUATOR_PROMPT

class EvaluatorAgent:
    def evaluate(self, user_message, state):
        prompt = EVALUATOR_PROMPT.format(
            user_message=user_message,
            state=json.dumps(state, indent=2)
        )

        response = call_llm(prompt)
        raw_text = response.get("text", "").strip()

        # Try to parse JSON safely
        parsed = validate_evaluator_json(raw_text)
        if parsed:
            # Ensure mode always exists
            if "mode" not in parsed:
                parsed["mode"] = "exploration"
            return parsed

        # Fallback
        return {
            "next_action": "follow_up",
            "mode": "clarification",  # safest fallback mode
            "maturity_score": 0,
            "clarity_score": 0,
            "gaps": ["Evaluator returned invalid JSON"],
            "contradictions": [],
            "summary_update": state["idea_summary"],
            "constraints_update": []
        }
