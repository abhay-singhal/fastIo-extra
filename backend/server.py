"""
Pod plumbing: the platform's preview edge routes /api/* to port 8001, where
its supervisor program runs `uvicorn server:app` from this directory.

The FastIO app's real API lives in the Express middleware inside the Vite dev
server (see server/index.ts, mounted on the app port). This ASGI app simply
reverse-proxies everything to it so the public URL serves one coherent app.
"""

import os

import httpx
from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse

app = FastAPI()

TARGET = os.environ.get("API_PROXY_TARGET", "http://127.0.0.1:3000")

HOP_BY_HOP = {"content-length", "transfer-encoding", "content-encoding", "connection"}


@app.api_route(
    "/{path:path}",
    methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
)
async def proxy(request: Request, path: str):
    body = await request.body()
    headers = {
        k: v
        for k, v in request.headers.items()
        if k.lower() not in ("host", "content-length", "connection")
    }
    async with httpx.AsyncClient() as client:
        resp = await client.request(
            request.method,
            f"{TARGET}{request.url.path}",
            params=request.query_params,
            content=body,
            headers=headers,
            timeout=45,
        )
    resp_headers = {
        k: v for k, v in resp.headers.items() if k.lower() not in HOP_BY_HOP
    }
    return StreamingResponse(
        iter([resp.content]), status_code=resp.status_code, headers=resp_headers
    )
