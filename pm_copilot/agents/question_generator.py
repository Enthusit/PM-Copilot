import json
from utils.llm_client import call_llm
from agents.prompts.question_generator_prompt import QUESTION_PROMPT

class QuestionGenerator:
    def generate(self, state, evaluation):
        prompt = QUESTION_PROMPT.format(
            state=json.dumps(state, indent=2),
            evaluation=json.dumps(evaluation, indent=2),
            mode=state["mode"]
        )

        response = call_llm(prompt)
        text = response.get("text", "").strip()

        # Extract the first question ending with '?'
        if "?" in text:
            return text.split("?")[0].strip() + "?"

        # Fallback when Gemini refuses to follow rules
        return "What is the core problem your idea aims to solve?"
