# DataScience/skill_extractor.py
import pandas as pd
import re
from typing import List, Dict

class JobSkillExtractor:
    def __init__(self):
        # A curated list of industry-standard technical keywords to scan for
        self.target_skills = [
            "python", "fastapi", "spring boot", "angular", "react", "flutter",
            "mysql", "postgresql", "docker", "kubernetes", "aws", "git",
            "llamaindex", "langgraph", "n8n", "java", "typescript", "mongodb"
        ]

    def extract_and_score_skills(self, jobs: List[Dict]) -> pd.DataFrame:
        """
        Processes raw job descriptions with Pandas to count keyword frequencies.
        """
        if not jobs:
            print("⚠️ No job data available to analyze.")
            return pd.DataFrame(columns=["Skill", "Frequency", "Market Demand %"])

        # Extract descriptions and clean text
        descriptions = []
        for job in jobs:
            desc = job.get("description", "")
            if desc:
                # Lowercase and clean out punctuation for simple string parsing
                clean_desc = re.sub(r'[^\w\s]', '', desc.lower())
                descriptions = descriptions + [clean_desc]

        # Put descriptions into a Pandas DataFrame for easy analysis
        df_jobs = pd.DataFrame(descriptions, columns=["cleaned_description"])
        total_jobs = len(df_jobs)

        skill_counts = {}
        # Mathematically check the occurrence of each target skill across jobs
        for skill in self.target_skills:
            # Check if the skill word exists as a separate word in the text
            contains_skill = df_jobs["cleaned_description"].str.contains(rf'\b{skill}\b', regex=True)
            count = contains_skill.sum()
            if count > 0:
                skill_counts[skill] = count

        # Convert final counts to a scannable statistical DataFrame
        df_skills = pd.DataFrame(list(skill_counts.items()), columns=["Skill", "Frequency"])
        
        # Calculate percentage frequency
        df_skills["Market Demand %"] = ((df_skills["Frequency"] / total_jobs) * 100).round(1)
        
        # Sort by frequency so the most important skills are at the very top
        return df_skills.sort_values(by="Frequency", ascending=False).reset_index(drop=True)

# --- Verification Block ---
if __name__ == "__main__":
    # Let's import our live fetcher to test the end-to-end data pipeline
    from DataScience.live_fetcher import LiveJobFetcher
    
    fetcher = LiveJobFetcher()
    extractor = JobSkillExtractor()
    
    # 1. Fetch live web payload
    raw_jobs = fetcher.fetch_live_jobs("Python Developer")
    
    # 2. Extract and count skill distributions mathematically
    print("\n📊 Processing text data with Pandas engine...")
    skill_matrix = extractor.extract_and_score_skills(raw_jobs)
    
    print("\n--- LIVE MARKET DEMAND ANALYSIS ---")
    print(skill_matrix.to_string())