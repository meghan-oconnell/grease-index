import db from "../client.js";

/**
 * @returns the service record created
 */
export async function createService({ name, description }) {
  const clean_description = description || null;
  const sql = `
        INSERT INTO services 
            (name, description)
        VALUES
            ($1, $2)
        RETURNING *
    `;

  const {
    rows: [service],
  } = await db.query(sql, [name, clean_description]);
  return service;
}
