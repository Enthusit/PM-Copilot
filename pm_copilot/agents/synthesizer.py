import json
from utils.llm_client import call_llm
from agents.prompts.synthesizer_prompt import SYNTH_PROMPT

class Synthesizer:
    def generate(self, state):
        prompt = SYNTH_PROMPT.format(
            state=json.dumps(state, indent=2)
        )

        response = call_llm(prompt)
        text = response.get("text", "").strip()

        # Safety: PRD must begin with "1. Problem Statement"
        if not text.startswith("1. Problem Statement"):
            # Gemini sometimes adds invisible artifacts → repair them
            idx = text.find("1. Problem Statement")
            if idx != -1:
                text = text[idx:]

        return text
