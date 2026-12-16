import express from "express";

const router = express.Router();

import { getServices } from "../db/queries/services.js";
import requireBody from "../middleware/requireBody.js";

// eventually make creating a service behind auth

router.route("/").get(async (req, res, next) => {
  try {
    console.log("...hit /services");
    const services = await getServices();
    res.send(services);
  } catch (error) {
    next(error);
  }
});

export default router;
