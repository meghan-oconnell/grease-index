import express from "express";

const app = express();

import getUserFromToken from "./middleware/getUserFromToken.js";
import servicePostsRouter from "./api/service_posts.js";
import servicesRouter from "./api/services.js";
import usersRouter from "./api/users.js";
import cors from "cors";

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(getUserFromToken);

app.use("/service-posts", servicePostsRouter);
app.use("/services", servicesRouter);
app.use("/users", usersRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong.");
});

export default app;

// test in postman
