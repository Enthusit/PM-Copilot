from state_manager_redis import RedisStateManager
from agents.evaluator import EvaluatorAgent
from agents.question_generator import QuestionGenerator
from agents.synthesizer import Synthesizer
from agents.summarizer import Summarizer

class Orchestrator:
    def __init__(self):
        self.state_manager = RedisStateManager()
        self.evaluator = EvaluatorAgent()
        self.generator = QuestionGenerator()
        self.synthesizer = Synthesizer()
        self.summarizer = Summarizer()

    def process(self, user_message: str, session_id: str):
        # 1. Load current state
        state = self.state_manager.get(session_id)

        # 2. Evaluate user message
        eval_result = self.evaluator.evaluate(user_message, state)

        # 3. Update state using evaluator output
        state = self.state_manager.update(session_id, eval_result)

        # 4. Append message to history
        state["history"].append(user_message)
        self.state_manager.save(session_id, state)

        # 5. Increment message counter
        state["message_count"] += 1
        self.state_manager.save(session_id, state)

        # 6. Every 6 messages → summarize
        if state["message_count"] % 6 == 0:
            updated_summary = self.summarizer.run(
                history=state["history"],
                existing_summary=state["conversation_summary"]
            )
            state["conversation_summary"] = updated_summary
            state["history"] = []
            self.state_manager.save(session_id, state)

        # 7. MODE LOGIC PROCESSING
        mode = eval_result.get("mode", state["mode"])
        action = eval_result["next_action"]
        maturity = eval_result["maturity_score"]

        # Override next_action based on mode
        if mode == "challenge":
            action = "challenge"
        elif mode == "clarification":
            action = "follow_up"
        elif mode == "refinement":
            action = "follow_up"
        elif mode == "finalize":
            action = "finalize"

        # Contradictions override
        if eval_result["contradictions"]:
            mode = "challenge"
            action = "challenge"

        # Finalization override
        if maturity >= 80 and not eval_result["gaps"] and not eval_result["contradictions"]:
            mode = "finalize"
            action = "finalize"

        # Save the resolved mode back to state
        state["mode"] = mode
        self.state_manager.save(session_id, state)

        # 8. If finalize → generate PRD
        if action == "finalize":
            prd = self.synthesizer.generate(state)
            return {
                "response": prd,
                "mode": "finalize",
                "completed": True
            }

        # 9. Otherwise → generate next question
        next_question = self.generator.generate(state, eval_result)
        return {
            "response": next_question,
            "mode": state["mode"],
            "maturity": state["maturity_score"],
            "gaps": state["gaps"]
        }
