import sys
import os
sys.path.append(os.path.dirname(__file__))
from dotenv import load_dotenv
load_dotenv()
from contextlib import asynccontextmanager
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from graph.rag_graph import rag_graph
from graph.rag_nodes import warmup
import uvicorn


@asynccontextmanager
async def lifespan(app):
    warmup()
    yield

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



class QueryRequest(BaseModel):
    question: str

class QueryResponse(BaseModel):
    question: str
    answer: str
    retrieved_chunks: list

@app.post("/chat",response_model=QueryResponse)
def chat(request: QueryRequest):

    config = {

        "tags": [
            "fastapi",
            "agentic-rag"
        ],

        "metadata": {
            "endpoint": "/chat"
        }
    }



    result = rag_graph.invoke(

        {
            "question": request.question,
            "documents": [],
            "answer": "",
            "rewrite_count": 0
        },
        config=config
    )

    chunks = []

    for doc in result["documents"]:

        chunks.append(
            {
                "content": doc.page_content,
                "metadata": doc.metadata
            }
        )

    return QueryResponse(

        question=request.question,

        answer=result["answer"],

        retrieved_chunks=chunks
    )

if __name__ == "__main__":

    port = int(os.environ.get("PORT",8080))

    uvicorn.run("main:app",host="0.0.0.0",port=port)