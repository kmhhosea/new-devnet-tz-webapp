from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import uvicorn

app = FastAPI(title="AI Grading Service")

class Submission(BaseModel):
    code: str
    language: str
    problem_id: str

@app.get("/")
async def root():
    return {"message": "AI Grading Service is Online"}

@app.post("/grade")
async def grade_submission(submission: Submission):
    try:
        # Placeholder for AI grading logic (grading.py)
        result = {
            "score": 85,
            "feedback": "Code is efficient but missing edge case handling.",
            "status": "passed"
        }
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
