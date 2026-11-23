import { fakerEN_US as faker } from "@faker-js/faker";
import { readFile } from "node:fs/promises";
import db from "./client.js";

import { createUser } from "./queries/users.js";
import { createService } from "./queries/services.js";
import { createServicePost } from "./queries/service_posts.js";

await db.connect();

await seedTables();

await db.end();

console.log("DB seeded");

async function seedTables() {
  const userIds = [];
  for (let i = 0; i < 150; i++) {
    const person = {
      username: faker.internet.username(),
      password: faker.internet.password(),
    };

    const user = await createUser(person);
    userIds.push(user.id);
  }

  // AI generated service names and descriptions
  const services = JSON.parse(
    await readFile(new URL("./data/services.json", import.meta.url), "utf8"),
  );

  const service_records = [];
  for (const service of services) {
    const service_record = await createService(service);
    service_records.push(service_record);
  }

  for (const service of service_records) {
    for (let i = 0; i < 5; i++) {
      const state = faker.location.state({ abbreviated: true });

      // AI generated list of car makes, models, and years
      const cars = JSON.parse(
        await readFile(new URL("./data/cars.json", import.meta.url), "utf-8"),
      );
      const car = cars[Math.floor(Math.random() * cars.length)];

      const service_post = {
        service_id: service.id,
        user_id: userIds[Math.floor(Math.random() * userIds.length)],
        state,
        zip_code: faker.location.zipCode({ state }),
        car_make: car.make,
        car_model: car.model,
        car_year: car.year,
        quoted_cost: 1,
        cost: 1,
        date_serviced: faker.date
          .between({ from: "2016-01-01", to: Date.now() })
          .toISOString()
          .split("T")[0],
        source: "seeded",
      };

      await createServicePost(service_post);
    }
  }
}
