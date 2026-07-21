# Backend/APP/main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from Backend.APP.schemas import ProjectRoadmapRequest
from Backend.APP.agents.workflow import StackAlignWorkflow

app = FastAPI(
    title="StackAlign.AI API",
    description="Data-driven multi-agent AI career copilot backend layer.",
    version="1.0.0"
)

# Enable CORS for frontend flexibility
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online", "project": "StackAlign.AI Multi-Agent Production Server"}

@app.post("/api/analyze-market")
async def analyze_market_gap(payload: ProjectRoadmapRequest):
    """
    POST Endpoint: Spawns the LlamaIndex Multi-Agent workflow loop to compute
    live market data gap analysis and output a generative portfolio project roadmap.
    """
    try:
        print(f"\n⚡ Incoming request for target role: '{payload.role_query}'")
        
        # 1. Instantiate the event-driven LlamaIndex agent workflow
        workflow = StackAlignWorkflow()
        
        # 2. Kick off the asynchronous agent coordination loop
        agent_results = await workflow.run(
            role_query=payload.role_query,
            user_skills=payload.user_skills
        )
        
        # 3. Handle data execution errors gracefully
        if "error" in agent_results.get("market_gap_summary", {}):
            raise HTTPException(
                status_code=404, 
                detail=agent_results["market_gap_summary"]["error"]
            )
            
        # 4. Return the fully orchestrated payload to the user
        return {
            "status": "success",
            "target_role": payload.role_query,
            "market_gap_analysis": agent_results["market_gap_summary"],
            "custom_portfolio_syllabus": agent_results["custom_project_syllabus"]
        }
        
    except HTTPException as http_ex:
        raise http_ex
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"Core Agent Workflow Execution Failure: {str(e)}"
        )