# Spotify GraphQL Wrapper 🎧

This repository contains a **Node.js** application that wraps the **Spotify Web API** using **GraphQL**.  
It provides a clean and simple way to query Spotify data (artists and albums.) through a GraphQL endpoint.

---

## 🧰 Tech Stack
- Node.js
- GraphQL
- Redis (for caching token)
- Docker / Docker Compose
- Spotify Web API

---

## 🔑 Spotify Developer Setup

To use this application, you must register a Spotify Developer App.

1. Open the Spotify Developer Dashboard:  
   https://developer.spotify.com/dashboard

2. Log in and click **"Create an App"**.

3. After creating the app, copy your:
   - **Client ID**
   - **Client Secret**

4. Set **Redirect URI**:
   - Add:
     ```
     http://127.0.0.1:3000/authorize
     http://127.0.0.1:3000/login
     ```
   - Save the settings.

> ⚠️ **Your redirect URL must match exactly** (including protocol, port, and path).  
> Otherwise Spotify will return `INVALID_REDIRECT_URI`.
---

## 🌱 Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
CLIENT_ID=your_spotify_client_id_here
CLIENT_SECRET=your_spotify_client_secret_here
REDIS_URL=redis://localhost:6379
```

## Variable Explanation
| Variable        | Description                                |
| --------------- | ------------------------------------------ |
| `PORT`          | Port where the GraphQL server runs         |
| `CLIENT_ID`     | Spotify Client ID from Developer Dashboard |
| `CLIENT_SECRET` | Spotify Client Secret                      |
| `REDIS_URL`     | Redis connection URL (local or Docker)     |


## 📦 Installation
**Install Dependencies**
```bash
npm install
```

**Start Application**
```bash
npm start
```

The server will run at: **http://localhost:3000**

**GraphQL Endpoint:**
```bash
http://localhost:3000/artist
http://localhost:3000/albums
```

## 🐳 Docker Compose for Redis

This project includes a **docker-compose.yml** to run Redis easily.

**Start Redis**
```bash
docker-compose up -d
```

## URL Options
| Context                                               | Value                    |
| ----------------------------------------------------- | ------------------------ |
| Access from host machine                              | `redis://localhost:6379` |
| Access from another container in same compose network | `redis://redis:6379`     |

Be sure your .env matches your setup.

