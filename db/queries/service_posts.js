import db from "../client.js";

/**
 * @returns the service_post record created
 */
export async function createServicePost({
  service_id,
  user_id,
  state,
  zip_code,
  car_make,
  car_model,
  car_year,
  quoted_cost,
  cost,
  date_serviced,
  shop_type,
  source,
}) {
  const clean_quoted_cost = quoted_cost ?? null;
  const clean_shop_type = shop_type || null;

  const sql = `
    INSERT INTO service_posts
        (service_id, user_id, state, zip_code, car_make, car_model, car_year, quoted_cost, cost, date_serviced, shop_type, source)
    VALUES
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12 )
    RETURNING *
`;

  const {
    rows: [service_post],
  } = await db.query(sql, [
    service_id,
    user_id,
    state,
    zip_code,
    car_make,
    car_model,
    car_year,
    clean_quoted_cost,
    cost,
    date_serviced,
    clean_shop_type,
    source,
  ]);
  return service_post;
}

export async function getServicePosts({
  user_id,
  service_id,
  state,
  zip_code,
} = {}) {
  const conditions = [];
  const params = [];

  function addSearchCondition(column, value) {
    if (value) {
      params.push(value);
      conditions.push(`${column} = $${params.length}`);
    }
  }

  addSearchCondition("service_posts.user_id", user_id);
  addSearchCondition("service_posts.service_id", service_id);
  addSearchCondition("service_posts.state", state);
  addSearchCondition("service_posts.zip_code", zip_code);

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const sql = `
    SELECT service_posts.*, services.name AS service_name
    FROM service_posts
    JOIN services
      ON service_posts.service_id = services.id
      ${whereClause}
    ORDER BY service_posts.date_serviced DESC
    LIMIT 200
  `;

  const { rows: service_posts } = await db.query(sql, params);
  return service_posts;
}

export async function getFlagged() {
  const sql = `
    SELECT * 
    FROM service_posts 
    WHERE flagged_count > 0
  `;

  const { rows: service_posts } = await db.query(sql);
  return service_posts;
}

export async function getServicePostById(id) {
  const sql = `
    SELECT *
    FROM service_posts
    WHERE id = $1
  `;

  const {
    rows: [service_post],
  } = await db.query(sql, [id]);
  return service_post;
}

export async function updateServicePostById(id, column, new_value) {
  const sql = `
    UPDATE service_posts
    SET "${column}" = $2
    WHERE id = $1
    RETURNING *
  `;

  const {
    rows: [service_post],
  } = await db.query(sql, [id, new_value]);
  return service_post;
  // maybe add an updated_at field and add that to this function too.
}

export async function deleteServicePostById(id) {
  const sql = `
    DELETE FROM service_posts
    WHERE id = $1
    RETURNING *
  `;

  const {
    rows: [service_post],
  } = await db.query(sql, [id]);
  return service_post;
}
