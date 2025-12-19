class StateManager:
    def __init__(self):
        self.sessions = {}

    def default_state(self):
        return {
            "idea_summary": "",
            "constraints": [],
            "gaps": [],
            "contradictions": [],
            "maturity_score": 0,
            "history": [],
            "conversation_summary": "",
            "message_count": 0

        }

    def get(self, session_id):
        if session_id not in self.sessions:
            self.sessions[session_id] = self.default_state()
        return self.sessions[session_id]

    def update(self, session_id, evaluation):
        state = self.sessions[session_id]

        # Update summary
        if evaluation.get("summary_update"):
            state["idea_summary"] = evaluation["summary_update"]

        # Append new constraints
        for item in evaluation.get("constraints_update", []):
            if item not in state["constraints"]:
                state["constraints"].append(item)

        # Replace gaps & contradictions
        state["gaps"] = evaluation.get("gaps", [])
        state["contradictions"] = evaluation.get("contradictions", [])

        # Update maturity
        state["maturity_score"] = evaluation.get("maturity_score", 0)

        return state
