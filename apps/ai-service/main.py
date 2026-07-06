"""
InsightX AI — FastAPI AI Service
Provides: NL→SQL, Forecasting, Anomaly Detection, Report Generation
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import uvicorn
import os


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🧠 InsightX AI Service starting up…")
    # Phase 5+: Load ML models, LangChain chains here
    yield
    print("InsightX AI Service shutting down…")


app = FastAPI(
    title="InsightX AI Service",
    description="AI/ML microservice for InsightX AI platform",
    version="0.1.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("NEXT_PUBLIC_APP_URL", "http://localhost:3000"),
                   os.getenv("BACKEND_URL", "http://localhost:4000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["Health"])
async def health() -> dict:
    return {"status": "ok", "service": "insightx-ai", "version": "0.1.0"}


# Phase 5: NL Query router
# from app.routers import nl_query
# app.include_router(nl_query.router, prefix="/nl-query", tags=["NL Query"])

# Phase 6: Forecasting router
# from app.routers import forecasting
# app.include_router(forecasting.router, prefix="/forecast", tags=["Forecasting"])

# Phase 7: Anomaly Detection router
# from app.routers import anomaly
# app.include_router(anomaly.router, prefix="/anomaly", tags=["Anomaly Detection"])

# Phase 8: Report Generation router
# from app.routers import reports
# app.include_router(reports.router, prefix="/reports", tags=["Reports"])


if __name__ == "__main__":
    port = int(os.getenv("AI_SERVICE_PORT", "8000"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
