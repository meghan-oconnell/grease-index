import db from "../client.js";
import bcrypt from "bcryptjs";

/**
 * @returns the user record  created
 */
export async function createUser({ username, password }) {
  const sql = `
    INSERT INTO users
        (username, password)
    VALUES
        ($1, $2)
    RETURNING *
  `;

  const {
    rows: [user],
  } = await db.query(sql, [username, password]);
  return user;
}

export async function getUserByUnAndPw(username, password) {
  const sql = `
    SELECT *
    FROM users
    WHERE username = $1
  `;

  const {
    rows: [user],
  } = await db.query(sql, [username]);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (isValid) {
    return null;
  }

  return user;
}

export async function getUserById(id) {
  const sql = `
    SELECT *
    FROM users
    WHERE id = $1
  `;

  const {
    rows: [user],
  } = await db.query(sql, [id]);
  return user;
}
