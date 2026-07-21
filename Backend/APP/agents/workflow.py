# Backend/APP/agents/workflow.py
from llama_index.core.workflow import Workflow, Event, StartEvent, StopEvent, step
from llama_index.llms.groq import Groq
from Backend.APP.agents.tools import compute_market_gap
from Backend.APP.config import settings

class GapAnalysisEvent(Event):
    """Passes the structural gap analysis and company targets from Agent 1 to Agent 2."""
    role_query: str
    user_skills: list
    gap_data: dict

class StackAlignWorkflow(Workflow):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.llm = Groq(
            model="llama-3.3-70b-versatile", 
            api_key=settings.GROQ_API_KEY
        )

    @step
    async def market_intelligence_agent(self, ev: StartEvent) -> GapAnalysisEvent:
        """Agent 1: Extracts real company hiring listings, technical gaps, and description context."""
        role_query = ev.get("role_query")
        user_skills = ev.get("user_skills")
        
        print(f"🤖 [Market Intelligence Agent] Extracting market vectors for '{role_query}'...")
        gap_results = compute_market_gap(role_query, user_skills)
        
        return GapAnalysisEvent(role_query=role_query, user_skills=user_skills, gap_data=gap_results)

    @step
    async def portfolio_orchestrator_agent(self, ev: GapAnalysisEvent) -> StopEvent:
        """Agent 2: Crafts a strategic career alignment report, tool upgrade advice, and project roadmap."""
        print("🤖 [Portfolio Orchestrator Agent] Personalizing strategic career & syllabus roadmap...")
        
        company_context = ""
        for idx, job in enumerate(ev.gap_data.get("live_listings", [])):
            company_context += f"- Company {idx+1}: {job['company']} hiring for '{job['title']}'. Requirements snippet: {job['snippet']}\n"

        missing_skills_list = [
            item['skill'] if isinstance(item, dict) else item 
            for item in ev.gap_data.get('missing_skills', [])
        ]

        prompt = f"""
        You are a Senior Principal Tech Lead and Engineering Mentor. 
        A candidate is aiming for the role of '{ev.role_query}'.
        
        Their Current Skillset: {ev.user_skills}
        Market Missing Skills Identified: {missing_skills_list}
        Live Market Job Descriptions Analyzed:
        {company_context}
        
        Provide a highly strategic, personalized career alignment report and project blueprint in clean Markdown.
        
        You MUST structure your advice with the following sections:
        
        ### 💡 Strategic Tool & Tech Stack Upgrade
        - Analyze what they already know vs what high-paying market positions demand.
        - Suggest modern high-demand alternatives or complements (e.g., if they use PowerBI, suggest Tableau/Looker or Python Plotly/Dash; if they use basic Flutter/React, suggest advanced state management, CI/CD pipelines, or native integrations).
        - Highlight crucial core foundations they MUST strengthen for this role (e.g., Statistics/Analytics, Math, Real-world Data Ingestion/Scraping, Cloud Services like AWS/Azure, and leveraging AI/LLM tooling to accelerate workflows).
        
        ### 🚀 Bridging Portfolio Project Blueprint
        - Design a production-grade, end-to-end portfolio project that incorporates their missing market skills alongside their current tools.
        - Explain how this project proves to hiring managers that they can solve real-world industry problems.
        
        ### 📋 Step-by-Step Practical Learning & Milestone Plan
        - Provide a clear, phase-by-phase roadmap on how to build the project while mastering the necessary techniques and concepts.
        """
        
        try:
            response = await self.llm.acomplete(prompt)
            return StopEvent(result={
                "market_gap_summary": ev.gap_data,
                "custom_project_syllabus": str(response)
            })
        except Exception as llm_error:
            print(f"\n❌ [GROQ LLM CRASH] Execution Failure: {llm_error}\n")
            raise llm_error