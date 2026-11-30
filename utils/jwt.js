import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "theSuperSecretSecret"; // should I be adding this to env?

export function createToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "24h" });
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}
