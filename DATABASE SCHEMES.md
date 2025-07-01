Users:
```sql
TABLE users (
    id UUID PRIMARY KEY,
    name text,
    email text UNIQUE,
    password text
)
```

Projects:
```sql
TABLE projects (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    name TEXT,
    image TEXT,
    platforms TEXT[],
    apikey TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
)
```

Dashboards:
```sql
TABLE dashboards (
    id UUID PRIMARY KEY,
    name TEXT,
    project_id UUID REFERENCES projects(id),
    widgets JSONB
)
```

Events:
```sql
TABLE events (
    id UUID PRIMARY KEY,
    name TEXT,
    project_id UUID REFERENCES projects(id),
    defaultprops JSONB,
    customprops JSONB,
    time TIMESTAMPTZ
)
```

WishList:
```sql
TABLE wishlist (
    id UUID PRIMARY KEY,
    name TEXT,
    project_id UUID REFERENCES projects(id),
    time TIMESTAMPTZ,
    description TEXT,
    upvotes BIGINT,
    status TEXT
)
```
