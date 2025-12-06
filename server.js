import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { serveStatic } from "@hono/node-server/serve-static";

const app = new Hono();

const replicaApp = process.env.APP_ENV;

app.use("/static/*", serveStatic({ root: "./" }));
app.get("/", () => {
  serveStatic({ path: "./static/index.html" });
  console.log(`Serving from replica: ${replicaApp}`);
});

serve(app);
