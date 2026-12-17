import express from "express";

const router = express.Router();

import {
  getServicePosts,
  createServicePost,
  getServicePostById,
  updateServicePostById,
  deleteServicePostById,
  getFlagged,
} from "../db/queries/service_posts.js";

import requireBody from "../middleware/requireBody.js";
import requireUser from "../middleware/requireUser.js";

const EDITABLE_COLUMNS = [
  "service_id",
  "state",
  "zip_code",
  "car_make",
  "car_model",
  "car_year",
  "quoted_cost",
  "cost",
  "date_serviced",
  "shop_type",
];

router
  .route("/")
  .get(async (req, res, next) => {
    try {
      const { user_id, service_id, state, zip_code } = req.query;
      const service_posts = await getServicePosts({
        user_id,
        service_id,
        state,
        zip_code,
      });
      res.send(service_posts);
    } catch (error) {
      next(error);
    }
  })
  .post(
    requireUser,
    requireBody([
      "service_id",
      "state",
      "zip_code",
      "car_make",
      "car_model",
      "car_year",
      "cost",
      "date_serviced",
    ]),
    async (req, res, next) => {
      try {
        console.log("... in backend post ServicePost... ", req.body);
        const service_post = await createServicePost({
          service_id: req.body.service_id,
          user_id: req.user.id,
          state: req.body.state,
          zip_code: req.body.zip_code,
          car_make: req.body.car_make,
          car_model: req.body.car_model,
          car_year: req.body.car_year,
          quoted_cost: req.body.quoted_cost,
          cost: req.body.cost,
          date_serviced: req.body.date_serviced,
          shop_type: req.body.shop_type,
          source: "organic-manual",
        });
        res.send(service_post);
      } catch (error) {
        next(error);
      }
    },
  ); // why does post need next and get does not?

router.route("/flagged").get(requireUser, async (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "moderator") {
    return res.status(403).send("You cannot see flagged posts."); // Is this error code telling too much?
  }
  try {
    const flagged_posts = await getFlagged();
    res.send(flagged_posts);
  } catch (error) {
    next(error);
  }
});

router.param("id", async (req, res, next, id) => {
  try {
    const service_post = await getServicePostById(id);
    if (!service_post) {
      return res.status(404).send("Post not found.");
    }
    req.service_post = service_post;
    next();
  } catch (error) {
    next(error);
  }
});
// when to and when not to use next()?
router
  .route("/:id")
  .get(async (req, res) => {
    res.status(200).send(req.service_post);
  })
  .put(
    requireUser,
    requireBody(["column", "new_value"]),
    async (req, res, next) => {
      if (
        req.service_post.user_id !== req.user.id &&
        req.user.role !== "admin"
      ) {
        return res.status(403).send("You can't edit this post.");
      }

      if (!EDITABLE_COLUMNS.includes(req.body.column)) {
        return res.status(400).send("That field can't be updated.");
      }

      try {
        const service_post = await updateServicePostById(
          req.service_post.id,
          req.body.column,
          req.body.new_value,
        );

        if (!service_post) {
          return res.status(404).send("Could not update post.");
        }
        return res.send(service_post);
      } catch (error) {
        next(error);
      }
    },
  )
  .delete(requireUser, async (req, res, next) => {
    if (req.service_post.user_id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).send("You can't edit this post.");
    }

    try {
      const deleted_service_post = await deleteServicePostById(
        req.service_post.id,
      );

      if (!deleted_service_post) {
        return res.status(400).send("Cannot return deleted post.");
      }

      return res.send(deleted_service_post);
    } catch (error) {
      next(error);
    }
  });

export default router;
