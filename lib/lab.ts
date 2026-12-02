export const systems = [
  { label: "Applications", nodes: ["Browser", "App server", "Database"], detail: "The browser sends a request to the application server. The server applies business rules, queries the database and returns a response.", event: "GET /dashboard", response: "200 OK · dashboard rendered" },
  { label: "Cloud", nodes: ["Edge CDN", "Load balancer", "App cluster"], detail: "Cached assets are served at the edge. The load balancer forwards uncached requests to an available application instance.", event: "Cache miss", response: "Origin response cached" },
  { label: "Serverless", nodes: ["Event trigger", "Function", "Object storage"], detail: "An event starts a short-lived function that transforms the payload and persists its output.", event: "object.created", response: "Object transformed and saved" },
  { label: "Database", nodes: ["API", "Primary", "Read replica"], detail: "The primary accepts writes and streams its change log to the replica for read-heavy queries.", event: "INSERT transaction", response: "Commit replicated" },
  { label: "APIs", nodes: ["Client", "API gateway", "Service"], detail: "The gateway validates credentials and routes the request to the service that owns the resource.", event: "POST /api/orders", response: "201 Created · order queued" },
  { label: "Automation", nodes: ["Webhook", "Job queue", "Worker"], detail: "Incoming events become queued jobs. A worker handles each job independently so transient failures can be retried.", event: "invoice.created", response: "Invoice delivery job processed" },
  { label: "CI/CD", nodes: ["Repository", "Build runner", "Deployment"], detail: "A commit triggers a build and test run. The tested artifact is promoted to the deployment target.", event: "Push to main", response: "Checks passed · release promoted" },
  { label: "Real time", nodes: ["Publisher", "Event broker", "Subscriber"], detail: "The broker fans out a published event to subscribers over an open connection.", event: "presence.updated", response: "Event delivered to subscribers" },
] as const;

export const stages = [
  ["Discovery", "Understand the people, the business and the constraints.", "Discovery notes"],
  ["Strategy", "Prioritize the smallest release that can prove the idea.", "Roadmap and success criteria"],
  ["Design", "Prototype the critical flows and test them with users.", "Interactive prototype"],
  ["Development", "Build in short cycles with working software at every review.", "Working increments"],
  ["Testing", "Exercise the real workflows, edge cases and supported devices.", "Release test report"],
  ["Deployment", "Ship with a rollout plan and checks that confirm the release is healthy.", "Production release"],
  ["Maintenance", "Use feedback and operational signals to guide the next iteration.", "Prioritized improvements"],
] as const;

export const demos = [
  { title: "Operations dashboard", type: "Business dashboards", challenge: "Help operators see changes in throughput without hunting through raw events.", solution: "A timeline with selectable reporting periods and a compact summary of activity.", stack: ["React", "TypeScript", "REST APIs"], system: 0, values: [[28, 48, 39, 65, 54, 82, 72], [46, 56, 63, 52, 79, 70, 92]] },
  { title: "Workflow monitor", type: "Automation", challenge: "Make it easy to see whether queued jobs are being processed consistently.", solution: "A job activity view that compares throughput across reporting periods.", stack: ["Node.js", "AWS Lambda", "DynamoDB"], system: 5, values: [[61, 38, 75, 49, 80, 68, 92], [33, 45, 55, 64, 75, 73, 85]] },
] as const;
