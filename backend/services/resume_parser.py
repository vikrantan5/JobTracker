import PyPDF2
import io
import logging

logger = logging.getLogger(__name__)


def parse_resume_pdf(pdf_content: bytes) -> str:
    """
    Extract text from PDF resume
    """
    try:
        pdf_file = io.BytesIO(pdf_content)
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        
        return text.strip()
        
    except Exception as e:
        logger.error(f"Error parsing PDF: {str(e)}")
        raise Exception(f"Failed to parse PDF: {str(e)}")
