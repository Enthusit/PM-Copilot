from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from orchestrator import Orchestrator
import uuid
import json
from state_manager_redis import RedisStateManager
#from fastapi.middleware.cors import CORSMiddleware



app = FastAPI()
orchestrator = Orchestrator()
state_debugger = RedisStateManager()
session_db = RedisStateManager()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/start_session")
def start_session():
    import time
    session_id = str(uuid.uuid4())

    state = session_db.default_state()
    session_db.save(session_id, state)

    # session metadata
    meta = {
        "session_id": session_id,
        "title": "Untitled PRD",
        "created_at": time.time()
    }

    # update index
    raw = session_db.db.get("sessions_index")
    sessions = json.loads(raw) if raw else []
    sessions.append(meta)
    session_db.db.set("sessions_index", json.dumps(sessions))

    return meta
@app.post("/set_session_title")
def set_title(payload: dict):
    session_id = payload.get("session_id")
    title = payload.get("title", "Untitled PRD")

    raw = session_db.db.get("sessions_index")
    if not raw:
        return {"error": "Session index empty"}

    sessions = json.loads(raw)

    # update target session
    for s in sessions:
        if s["session_id"] == session_id:
            s["title"] = title

    session_db.db.set("sessions_index", json.dumps(sessions))
    return {"status": "updated", "session_id": session_id, "title": title}


@app.post("/message")
def handle_message(payload: dict):
    try:
        user_message = payload.get("message", "").strip()
        session_id = payload.get("session_id", "").strip()

        if not session_id:
            return {"error": "session_id missing"}

        result = orchestrator.process(user_message, session_id)
        return result

    except Exception as e:
        return {"error": str(e)}

@app.post("/end_session")
def end_session(payload: dict):
    session_id = payload.get("session_id", "")
    return {"status": "terminated"}

@app.get("/debug_state")
def debug_state(session_id: str):
    try:
        state = state_debugger.get(session_id)
        return {"state": state}
    except Exception as e:
        return {"error": str(e)}
    
@app.get("/sessions")
def list_sessions():
    try:
        raw = session_db.db.get("sessions_index")
        if not raw:
            return {"sessions": []}
        return {"sessions": json.loads(raw)}
    except Exception as e:
        return {"error": str(e)}

