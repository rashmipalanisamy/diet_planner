from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
from crud import register_user, login_user

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Accept all origins (for local frontend)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register")
async def register(username: str = Form(...), email: str = Form(...), password: str = Form(...)):
    return register_user(username, email, password)

@app.post("/login")
async def login(email: str = Form(...), password: str = Form(...)):
    return login_user(email, password)

