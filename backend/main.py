
from fastapi import FastAPI, UploadFile, File, HTTPException
import pymupdf

app = FastAPI(
    title="SYRA Documents",
    description="An AI-powered document understanding platform.",
    version="0.1.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to SYRA Documents!",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    pdf_bytes = await file.read()

    try:
        with pymupdf.open(stream=pdf_bytes, filetype="pdf") as document:
            extracted_text = ""

            for page_number, page in enumerate(document, start=1):
                extracted_text += f"\n--- Page {page_number} ---\n"
                extracted_text += page.get_text()

            return {
                "filename": file.filename,
                "total_pages": len(document),
                "extracted_text": extracted_text
            }

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not read this PDF file."
        )

    finally:
        await file.close()