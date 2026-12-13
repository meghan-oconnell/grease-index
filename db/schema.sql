-- comment out once we have successful schema set up
DROP TABLE IF EXISTS service_posts;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS users;
DROP TYPE IF EXISTS us_state;

CREATE TYPE us_state AS ENUM (
    'AL',
    'AK',
    'AZ',
    'AR',
    'CA',
    'CO',
    'CT',
    'DE',
    'DC',
    'FL',
    'GA',
    'HI',
    'ID',
    'IL',
    'IN',
    'IA',
    'KS',
    'KY',
    'LA',
    'ME',
    'MD',
    'MA',
    'MI',
    'MN',
    'MS',
    'MO',
    'MT',
    'NE',
    'NV',
    'NH',
    'NJ',
    'NM',
    'NY',
    'NC',
    'ND',
    'OH',
    'OK',
    'OR',
    'PA',
    'RI',
    'SC',
    'SD',
    'TN',
    'TX',
    'UT',
    'VT',
    'VA',
    'WA',
    'WV',
    'WI',
    'WY'
);

CREATE TABLE users (
    id serial PRIMARY KEY,
    username text NOT NULL,
    password text NOT NULL,
    role text NOT NULL DEFAULT 'contributor'
        CONSTRAINT users_role_check CHECK (role IN ('contributor', 'moderator', 'admin')),
    created_at timestamptz NOT NULL DEFAULT now(),
    login_count integer NOT NULL DEFAULT 0,
    last_login timestamptz
);

CREATE UNIQUE INDEX user_username_lower ON users (LOWER(username));

CREATE TABLE services (
    id serial PRIMARY KEY,
    name text UNIQUE NOT NULL,
    description text 
);

CREATE TABLE service_posts (
    id serial PRIMARY KEY,
    service_id integer NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    user_id integer REFERENCES users(id) ON DELETE SET NULL,
    state us_state NOT NULL,
    zip_code text NOT NULL CHECK (zip_code ~ '^\d{5}$'),   -- AI generated regex
    car_make text NOT NULL,
    car_model text NOT NULL,
    car_year integer NOT NULL CHECK (car_year BETWEEN 1886 AND 2100),
    quoted_cost numeric(12,2) CHECK (quoted_cost >= 0),
    cost numeric(12,2) NOT NULL CHECK (cost >= 0),
    date_serviced date NOT NULL,
    shop_type text CHECK (shop_type in ('independent', 'chain', 'dealer')),
    flagged_count integer NOT NULL DEFAULT 0,
    status text NOT NULL DEFAULT 'published' CHECK (status in ('published', 'flagged', 'blocked')),
    source text NOT NULL CHECK (source in ('seeded', 'organic-manual', 'organic-photo')),
    date_created date NOT NULL DEFAULT now()
);

