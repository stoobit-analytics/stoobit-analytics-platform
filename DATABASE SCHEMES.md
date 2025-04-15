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
    user TEXT REFERENCES users(id),
    name TEXT UNIQUE,
    image TEXT,
    platforms TEXT[],
    apikey TEXT UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now()
)
```
