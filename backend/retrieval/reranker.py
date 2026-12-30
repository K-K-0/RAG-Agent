from sentence_transformers import CrossEncoder
from langsmith import traceable


class Reranker:

    def __init__(self):
        self.model = CrossEncoder(
            "cross-encoder/ms-marco-MiniLM-L-6-v2"
        )
    @traceable(name="Cross Encoder Reranker")
    def rerank(self, query, documents, top_k=5):
        pairs = []

        for doc in documents:
            pairs.append([
                query, doc.page_content
            ])

        scores = self.model.predict(pairs)
        for doc, score in zip(documents, scores):
            print(score, doc.metadata)

        ranked = sorted(
            zip(documents, scores),
            key=lambda x: x[1],
            reverse=True
        )

        return [
            doc
            for doc, score in ranked[:top_k]
        ]
