from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key)

def call_llm(prompt: str):
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        # Gemini responses store text in `response.text`
        return {
            "text": response.text
        }

    except Exception as e:
        return {
            "text": f"ERROR: {str(e)}"
        }
