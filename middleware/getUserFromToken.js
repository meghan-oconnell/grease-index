import { verifyToken } from "../utils/jwt.js";
import { getUserById } from "../db/queries/users.js";

export default async function getUserFromToken(req, res, next) {
  const authorization = req.get("authorization");

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next();
  }

  console.log({ authorization });

  const token = authorization.split(" ")[1];
  console.log({ token });

  try {
    const { id } = verifyToken(token);

    const user = await getUserById(id);

    req.user = user;

    next();
  } catch (error) {
    res.status(401).send("Invalid token");
  }
}
