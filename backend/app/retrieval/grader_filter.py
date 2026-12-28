
from langchain_core.runnables.config import ContextThreadPoolExecutor

from llm.grader import DocumentGrader


class GradedRetrival:

    def __init__(self):
        self.grader = DocumentGrader()

    def filter_document(self, question, documents):
        if not documents:
            return []

        with ContextThreadPoolExecutor(max_workers=len(documents)) as pool:
            results = list(pool.map(
                lambda doc: self.grader.grade(question, doc.page_content),
                documents,
            ))

        return [
            doc
            for doc, result in zip(documents, results)
            if "yes" in result.lower()
        ]


# from llm.grader import  DocumentGrader

# class GradedRetrival:

#     def __init__(self):
#         self.grader = DocumentGrader()


#     def filter_document(self, question, documents):

#         good_document = []

#         for doc in documents:
#             result = self.grader.grade(question, doc.page_content)

#             if "yes" in result:
#                 good_document.append(doc)

#         return good_document


