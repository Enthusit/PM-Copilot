from utils.llm_client import call_llm
from agents.prompts.summarizer_prompt import SUMMARIZER_PROMPT

class Summarizer:
    def run(self, history, existing_summary):
        prompt = SUMMARIZER_PROMPT.format(
            history="\n".join(history),
            summary=existing_summary
        )

        response = call_llm(prompt)
        text = response.get("text", "").strip()

        # Guarantee single paragraph (Gemini sometimes inserts double newlines)
        return " ".join(text.split())
