import os
from dotenv import load_dotenv

load_dotenv()


print("KEY:")
print(os.getenv("LANGSMITH_API_KEY")[:15])


from langsmith import Client


client = Client(
    api_key=os.getenv("LANGSMITH_API_KEY")
)


projects = client.list_projects(limit=5)


for project in projects:
    print(project.name)