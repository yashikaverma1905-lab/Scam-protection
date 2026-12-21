from fastapi import FastAPI

from backend.app.routers.health import router as health_router

app = FastAPI(title="ScamShield AI API", version="0.1.0")


@app.get("/")
def read_root() -> dict[str, str]:
    return {"message": "ScamShield AI API"}


app.include_router(health_router)
