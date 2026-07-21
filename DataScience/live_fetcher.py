# DataScience/live_fetcher.py
import requests
from typing import List, Dict
from Backend.APP.config import settings

class LiveJobFetcher:
    def __init__(self):
        # Dynamically pulls credentials validated by our Pydantic Config layer
        self.app_id = settings.ADZUNA_APP_ID
        self.app_key = settings.ADZUNA_APP_KEY
        # Querying the US market as our baseline data standard
        self.base_url = "https://api.adzuna.com/v1/api/jobs/us/search/1"

    def fetch_live_jobs(self, query_role: str) -> List[Dict]:
        """
        Hits the live API to retrieve fresh job market details posted within the last 30 days.
        """
        params = {
            "app_id": self.app_id,
            "app_key": self.app_key,
            "what": query_role,
            "content-type": "application/json",
            "max_days_old": 30
        }
        
        try:
            print(f"📡 Requesting real-time web data for: '{query_role}'...")
            response = requests.get(self.base_url, params=params, timeout=10)
            
            # Catches bad API keys, bad connections, or rate limits automatically
            response.raise_for_status() 
            
            data = response.json()
            job_listings = data.get("results", [])
            print(f"✅ Successfully fetched {len(job_listings)} active listings.")
            return job_listings
            
        except requests.exceptions.HTTPError as http_err:
            print(f"❌ API Authentication or HTTP error occurred: {http_err}")
            return []
        except Exception as e:
            print(f"❌ An unexpected connection error occurred: {e}")
            return []

# --- Verification Block ---
if __name__ == "__main__":
    fetcher = LiveJobFetcher()
    # Let's run a test query to verify everything hooks up beautifully
    results = fetcher.fetch_live_jobs("Python Developer")
    
    if results:
        print("\n--- LIVE PAYLOAD SAMPLE ---")
        print(f"Sample Title  : {results[0].get('title')}")
        print(f"Sample Company: {results[0].get('company', {}).get('display_name')}")
    else:
        print("\n❌ Fetch failed. Double-check your values inside the .env file.")