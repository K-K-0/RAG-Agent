import pickle
from rank_bm25 import BM25Okapi


class BM25Indexer:

    INDEX_PATH = "storage/bm25.pkl"


    @classmethod
    def build(cls, documents):

        texts = [
            doc.page_content.lower()
            for doc in documents
        ]


        tokenized_docs = [
            text.split()
            for text in texts
        ]


        bm25 = BM25Okapi(
            tokenized_docs
        )


        with open(cls.INDEX_PATH, "wb") as f:

            pickle.dump(
                {
                    "bm25": bm25,
                    "documents": documents
                },
                f
            )