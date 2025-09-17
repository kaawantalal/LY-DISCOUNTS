import requests
import uuid

class AgentClient:
    def __init__(self, base_url="http://localhost:8001"):
        self.base_url = base_url

    def send(self, message, application_id="discount-app", agent_state=None, settings=None):
        payload = {
            "allMessages": [
                {"role": "user", "content": message}
            ],
            "applicationId": application_id,
            "traceId": str(uuid.uuid4()),
            "agentState": agent_state or {},
            "settings": settings or {}
        }
        res = requests.post(f"{self.base_url}/message", json=payload)
        res.raise_for_status()
        return res.json()

if __name__ == "__main__":
    client = AgentClient()
    reply = client.send("Scaffold a Next.js + FastAPI app with a login system")
    print(reply)
