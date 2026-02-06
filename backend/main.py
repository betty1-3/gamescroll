from fastapi import FastAPI, HTTPException
import json
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = "games.json"

def load_games():
    with open(DATA_FILE,"r") as f:
        return json.load(f)

def save_games(data):
    with open(DATA_FILE,"w") as f:
        json.dump(data,f,indent=2)

@app.get("/games")
def get_games():
    return load_games()

@app.post("/play/{game_id}")
def play_game(game_id:str):
    games = load_games()
    for g in games:
        if g["id"] == game_id:
            g["plays"] += 1
            save_games(games)
            return {"status":"play updated"}
    raise HTTPException(status_code=404)

@app.post("/like/{game_id}")
def like_game(game_id:str):
    games = load_games()
    for g in games:
        if g["id"] == game_id:
            g["likes"] += 1
            save_games(games)
            return {"status":"like updated"}
    raise HTTPException(status_code=404)
