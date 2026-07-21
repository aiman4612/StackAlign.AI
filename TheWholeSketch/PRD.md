# Project Requirements Document (PRD): StackAlign.AI

## 1. Executive Summary
StackAlign.AI is a data-driven, multi-agent AI career copilot that eliminates the gap between university/fresh-graduate skillsets and the real-world job market. Instead of relying on static, outdated suggestions, StackAlign.AI fetches live job postings via web APIs, processes the raw text mathematically using Python data science libraries, and utilizes event-driven AI agents via LlamaIndex to design a personalized, production-grade project roadmap.

## 2. Core Features
* **Live Market Fetching:** Interacts with real-time job APIs (e.g., Adzuna) to fetch active postings for a targeted role.
* **Data Science Skill Extractor:** Analyzes messy job descriptions dynamically using Pandas and string parsing to mathematically calculate skill frequency percentages.
* **Cooperative Multi-Agent Workflow:** 
  * **Market Intelligence Agent:** Analyzes the raw statistical gap between user skills and market data.
  * **Portfolio Orchestrator Agent:** Converts the gap report into a highly detailed, personalized system architecture design and project syllabus.
* **FastAPI Server:** Provides high-performance, asynchronous endpoints to stream agent executions and results.

## 3. Success Metrics (MVP)
* End-to-end execution of a skill gap calculation under 15 seconds.
* Zero-hallucination guarantee on market demand metrics by grounding the agent strictly in the parsed Pandas data output.
* Generation of a valid, fully realized project architecture blueprint tailored to the user's missing skills.