from fastapi import APIRouter, UploadFile, File
from app.services.parser import parse_excel
from app.utils.column_detector import detect_columns
from app.services.recon_agent import recon_preview

router = APIRouter()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    contents = await file.read()

    df = parse_excel(contents)

    # Detect column types
    detected = detect_columns(df.columns)

    # Run preview of recon logic
    preview = recon_preview(df, detected)

    return {
        "columns": list(df.columns),
        "detected_types": detected,
        "preview": preview
    }