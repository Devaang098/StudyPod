# StudyPod

An iPod-inspired desk study buddy to track study sessions, listen to music, and send session feedback to a companion app.

> Note: Evolved from the **StudyPulse** ESP32 & TypeScript starter project.

## What StudyPod Does

- **Study Session Timer:** Track focused study sessions directly from a desk hardware device.
- **Companion App Feedback:** Send session updates and task progress to the StudyPod companion app & backend.
- **iPod-Inspired Music Mode:** Classic iPod-style playback experience for listening to music while studying *(planned)*.

## Current Starter Codebase

| File | Purpose |
| --- | --- |
| `firmware/study_watch.ino` | ESP32 starter sketch using Select (`GPIO 14`) and Next (`GPIO 27`) buttons to toggle timer state and switch between Timer and Task screens over Serial (`115200` baud). |
| `src/server.ts` | Node.js TypeScript HTTP server on port `3000` exposing `GET /tasks` and `POST /tasks` with `sessionsDone` tracking. |
| `src/step1-basics.ts` | Early TypeScript basics script defining the `Task` interface and list operations. |
| `package.json` | Project metadata and `npm start` script (`node src/server.ts`). |

## Running the Backend Locally

```bash
npm start
```

The server listens on `http://localhost:3000` and exposes:

- `GET /tasks` — List current study tasks and `sessionsDone` counts.
- `POST /tasks` — Create a new study task with a JSON body (`{"title": "..."}`).

## Next Milestones

- Replace `delay(40)` button debounce in `firmware/study_watch.ino` with non-blocking `millis()` timing.
- Add iPod-style click-wheel/OLED navigation and music playback controls.
- Connect hardware session feedback and persistent storage to the companion app.
