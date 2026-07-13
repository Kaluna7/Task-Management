import express from "express";
import cors from "cors";

import categoryRoutes from "./routes/category.routes.js";
import taskRoutes from "./routes/task.routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/categories", categoryRoutes);

app.use("/api/tasks", taskRoutes);

export default app;