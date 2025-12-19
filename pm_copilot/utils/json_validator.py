import json

REQUIRED_FIELDS = {
    "next_action": str,
    "maturity_score": int,
    "clarity_score": int,
    "gaps": list,
    "contradictions": list,
    "summary_update": str,
    "constraints_update": list
}

def validate_evaluator_json(raw: str):
    try:
        data = json.loads(raw)
    except:
        return None  # invalid JSON

    # Ensure no fields missing
    for field, ftype in REQUIRED_FIELDS.items():
        if field not in data or not isinstance(data[field], ftype):
            return None

    return data
