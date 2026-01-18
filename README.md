# Knowledge Sharing App

A full-stack application for sharing knowledge sessions.

## Architecture

- **Backend**: FastAPI with MongoDB
- **Frontend**: Angular with Angular Material

## Local Development

### Backend
```bash
cd backend
pip install -r requirements.txt
# Copy .env.example to .env and update values if needed
cp .env.example .env
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

## Deployment

### Using Docker Compose

1. Update the production API URL in `frontend/src/environments/environment.prod.ts`
2. Set environment variables for backend (MONGO_URL, ALLOWED_ORIGINS)
3. Run `docker-compose up --build`

### Environment Variables

- `MONGO_URL`: MongoDB connection string
- `DATABASE_NAME`: MongoDB database name (default: knowledge_sharing)
- `COLLECTION_NAME`: MongoDB collection name (default: sessions)
- `APP_TITLE`: FastAPI app title (default: Knowledge Sharing API)
- `API_PREFIX`: API route prefix (default: /api)
- `HOST`: Server host (default: 0.0.0.0)
- `PORT`: Server port (default: 8001)
- `ALLOWED_ORIGINS`: Comma-separated list of allowed CORS origins (use "*" for all origins, note: credentials will be disabled when "*" is used)

## Production Considerations

- Pin dependencies for reproducible builds
- Use environment variables for configuration
- Enable HTTPS
- Set up proper logging and monitoring