import express from "express";

const app = express();

import getUserFromToken from "./middleware/getUserFromToken.js";
import usersRouter from "./api/users.js";

app.use(express.json());
app.use(getUserFromToken);

app.use("/users", usersRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong.");
});

export default app;
