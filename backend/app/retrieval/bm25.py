import pickle
from langchain_core.documents import Document


class BM25Search:


    INDEX_PATH = "storage/bm25.pkl"

    @classmethod
    def load(cls):

        with open(cls.INDEX_PATH,"rb") as f:

            data = pickle.load(f)

        return cls(
            bm25=data["bm25"],
            documents=data["documents"]
        )

    def __init__(self, bm25, documents):

        self.bm25 = bm25
        self.documents = documents
        self.k = 3


    def invoke(self, query):

        tokens = query.lower().split()


        scores = self.bm25.get_scores(tokens)


        ranked = sorted(
            zip(scores,self.documents),
            key=lambda x:x[0],
            reverse=True
        )


        docs=[]

        for score,doc in ranked[:self.k]:

            docs.append(doc)


        return docs