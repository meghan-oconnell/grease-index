export default async function requireUser(req, res, next) {
  if (!req.user) {
    return res.status(401).send("Unauthorized");
  }
  console.log("req.user: ", req.user);
  next();
}
