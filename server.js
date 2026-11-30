import app from "./app.js";
import db from "./db/client.js"; // check this

const PORT = process.env.PORT || 8080;

// double check this
await db.connect();

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
