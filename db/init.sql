CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
                       id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                       name TEXT NOT NULL,
                       email TEXT UNIQUE NOT NULL,
                       password TEXT NOT NULL
);

CREATE TABLE projects (
                          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                          user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                          name TEXT NOT NULL,
                          image TEXT,
                          platforms TEXT[],
                          apikey TEXT UNIQUE NOT NULL,
                          created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE dashboards (
                            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                            name TEXT NOT NULL,
                            project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
                            widgets JSONB
);

CREATE TABLE events (
                        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                        name TEXT NOT NULL,
                        project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
                        defaultprops JSONB,
                        customprops JSONB,
                        time TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE wishlist (
                          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                          name TEXT NOT NULL,
                          project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
                          time TIMESTAMPTZ DEFAULT now(),
                          description TEXT,
                          upvotes BIGINT DEFAULT 0,
                          status TEXT
);