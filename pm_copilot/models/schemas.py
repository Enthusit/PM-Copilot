from pydantic import BaseModel
from typing import List

class EvaluationSchema(BaseModel):
    next_action: str
    maturity_score: int
    clarity_score: int
    gaps: List[str]
    contradictions: List[str]
    summary_update: str
    constraints_update: List[str]
