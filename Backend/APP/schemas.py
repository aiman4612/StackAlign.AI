# Backend/APP/schemas.py
from pydantic import BaseModel, Field
from typing import List, Dict

class ProjectRoadmapRequest(BaseModel):
    role_query: str = Field(..., description="The target job role to fetch and analyze", example="Python Developer")
    user_skills: List[str] = Field(..., description="List of skills the user already possesses", example=["Python", "MySQL"])

class SkillAnalysisItem(BaseModel):
    skill: str
    frequency: int
    market_demand_pct: float = Field(..., alias="Market Demand %")

    class Config:
        populate_by_name = True

class RoadmapResponse(BaseModel):
    target_role: str
    total_listings_analyzed: int
    market_skills_matrix: List[Dict]  # Will hold the structured output of our Pandas engine
    missing_skills: List[str]
    status: str = "success"