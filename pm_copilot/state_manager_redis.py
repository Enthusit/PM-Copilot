import json
import redis

class RedisStateManager:
    def __init__(self):
        self.db = redis.Redis(host="localhost", port=6379, db=0)

    def default_state(self):
        return {
            "idea_summary": "",
            "constraints": [],
            "gaps": [],
            "contradictions": [],
            "maturity_score": 0,
            "history": [],
            "conversation_summary": "",
            "message_count": 0,
            "mode": "exploration"  # MODE SUPPORT
        }

    def get(self, session_id):
        raw = self.db.get(session_id)
        if raw is None:
            state = self.default_state()
            self.db.set(session_id, json.dumps(state))
            return state

        try:
            return json.loads(raw)
        except:
            # corrupted state fallback
            state = self.default_state()
            self.db.set(session_id, json.dumps(state))
            return state

    def update(self, session_id, evaluation):
        state = self.get(session_id)

        # Update summary
        if evaluation.get("summary_update"):
            state["idea_summary"] = evaluation["summary_update"]

        # Update constraints
        for c in evaluation.get("constraints_update", []):
            if c not in state["constraints"]:
                state["constraints"].append(c)

        # Update gaps, contradictions, maturity
        state["gaps"] = evaluation.get("gaps", state["gaps"])
        state["contradictions"] = evaluation.get("contradictions", state["contradictions"])
        state["maturity_score"] = evaluation.get("maturity_score", state["maturity_score"])

        # MODE SUPPORT
        state["mode"] = evaluation.get("mode", state.get("mode", "exploration"))

        # Save back to Redis
        self.db.set(session_id, json.dumps(state))
        return state

    def save(self, session_id, state):
        """Force-persist state to Redis."""
        self.db.set(session_id, json.dumps(state))
