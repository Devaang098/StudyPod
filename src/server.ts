import http from "node:http";

// 1. TypeScript "interface" = like a C++ struct.
// It defines the exact shape every StudyTask must have.
interface StudyTask {
  id: number;
  title: string;
  completed: boolean;
  sessionsDone: number;
}

// 2. Temporary in-memory storage (we will replace this with SQLite on Day 6).
const tasks: StudyTask[] = [
  { id: 1, title: "DSA: Binary Trees", completed: false, sessionsDone: 0 },
  { id: 2, title: "ECE: I2C & Timers", completed: false, sessionsDone: 1 },
];
let nextId = 3;

// Helper to send a JSON response cleanly.
function sendJson(res: http.ServerResponse, statusCode: number, data: unknown): void {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

// 3. Create the HTTP Server — runs this callback every time a request arrives.
const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;

  // Endpoint 1: GET /tasks -> send back all tasks
  if (method === "GET" && url === "/tasks") {
    sendJson(res, 200, tasks);
    return;
  }

  // Endpoint 2: POST /tasks -> read JSON body and create a new task
  if (method === "POST" && url === "/tasks") {
    let body = "";

    // Data arrives over the network in small chunks:
    req.on("data", (chunk: Buffer) => {
      body += chunk.toString();
    });

    // Once all chunks arrive, parse the JSON and save the task:
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body) as { title?: string };
        const title = parsed.title?.trim();

        if (!title) {
          sendJson(res, 400, { error: "Please provide a non-empty title" });
          return;
        }

        const newTask: StudyTask = {
          id: nextId++,
          title,
          completed: false,
          sessionsDone: 0,
        };
        tasks.push(newTask);
        sendJson(res, 201, newTask);
      } catch {
        sendJson(res, 400, { error: "Invalid JSON body" });
      }
    });
    return;
  }

  // Anything else -> 404 Not Found
  sendJson(res, 404, { error: "Route not found" });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`StudyPulse server running at http://localhost:${PORT}`);
});
