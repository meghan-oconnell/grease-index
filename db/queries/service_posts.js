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
  const clean_quoted_cost = quoted_cost || null;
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

export async function getServicePosts() {}

export async function getServicePostsById(id) {}

export async function updateServicePostsById(id) {}

export async function deleteServicePostById(id) {}
