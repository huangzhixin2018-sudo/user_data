# Sleep UID Service

Node.js + SQLite backend for generating and querying UIDs used by the sleep mini program’s “supervised check-in” module.

## Features

- Auto-generates collision-resistant alphanumeric UIDs with configurable length.
- Persists users in SQLite (`uid`, `nickname`, `created_at`).
- REST API for creating users and retrieving by UID.
- Ready for Railway deployment (single `node` service + file-based DB).

## Project Layout

```
data/
├─ package.json
├─ storage/            # SQLite database lives here (created on first run)
└─ src/
   ├─ db.js            # SQLite connection + schema bootstrap
   ├─ uid.js           # UID generator
   ├─ userService.js   # CRUD helpers
   ├─ routes/users.js  # Express router
   └─ server.js        # App entrypoint
```

## Running Locally

```bash
cd data
npm install
npm run dev
```

Environment variables:

| Name | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | HTTP server port |
| `SQLITE_DB_DIR` | `./storage` | Folder for the sqlite file |
| `SQLITE_DB_FILE` | `sleep_uid.db` | DB filename |
| `UID_LENGTH` | `8` | Generated UID length |

The API:

| Method | Path | Body | Description |
| --- | --- | --- | --- |
| `POST` | `/api/users` | `{ "nickname": "小睡神" }` | Creates a user, auto-assigns `uid` |
| `GET` | `/api/users/:uid` | – | Fetches nickname + metadata |

Example request:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"nickname":"测试用户"}'
```

Response:

```json
{
  "id": 1,
  "uid": "AB12CD34",
  "nickname": "测试用户",
  "created_at": "2025-11-25T05:00:00.000Z"
}
```

## Railway Deployment

1. Create a new Node service in Railway, connect this repository or deploy via CLI.
2. Set `PORT` to the port Railway injects (`$PORT`) – Railway does this automatically.
3. (Optional) Attach a persistent volume and mount it to `/app/data/storage` so the SQLite file survives restarts.
4. Deploy — Railway will run `npm install` and `npm start` by default.

## Connecting from the Mini Program

Configure the mini program to call the hosted endpoints:

- Create user: `POST https://<railway-app>.up.railway.app/api/users`
- Query user: `GET https://<railway-app>.up.railway.app/api/users/{uid}`

Future fields (e.g., buddy relationships, schedule constraints) can be added to the `users` table via migrations or by introducing related tables sharing the `uid`.

