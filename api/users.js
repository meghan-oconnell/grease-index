import express from "express";

const router = express.Router();

import requireBody from "../middleware/requireBody.js";
import {
  createUser,
  getUserByUnAndPw,
  updateLoginInfo,
} from "../db/queries/users.js";
import { createToken } from "../utils/jwt.js";

router
  .route("/register")
  .post(requireBody(["username", "password"]), async (req, res, next) => {
    const { username, password } = req.body;
    try {
      const user = await createUser({ username, password });
      const token = createToken({ id: user.id });

      await updateLoginInfo(user.id);

      res.status(201).send({ token });
    } catch (error) {
      next(error);
    }
  });

router
  .route("/login")
  .post(requireBody(["username", "password"]), async (req, res, next) => {
    const { username, password } = req.body;
    try {
      const user = await getUserByUnAndPw(username, password);

      if (!user) {
        return res.status(401).send("Invalid username or password.");
      }

      const token = createToken({ id: user.id });

      await updateLoginInfo(user.id);

      res.send({ token });
    } catch (error) {
      next(error);
    }
  });

router.route("/me").get(async (req, res, next) => {
  // do I need the next? ... understand why
  if (!req.user) {
    return res.status(401).send("User not found.");
  }
  res.send(req.user);
});

export default router;
