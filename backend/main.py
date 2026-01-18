from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title=os.getenv("APP_TITLE", "Knowledge Sharing API"))

# CORS middleware to allow Angular frontend
allowed_origins_str = os.getenv("ALLOWED_ORIGINS", "*")
if allowed_origins_str == "*":
    allow_origins = ["*"]
    allow_credentials = False
else:
    allow_origins = allowed_origins_str.split(",")
    allow_credentials = True

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_prefix = os.getenv("API_PREFIX", "/api")
app.include_router(router, prefix=api_prefix)

if __name__ == "__main__":
    import uvicorn
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8001"))
    uvicorn.run(app, host=host, port=port)