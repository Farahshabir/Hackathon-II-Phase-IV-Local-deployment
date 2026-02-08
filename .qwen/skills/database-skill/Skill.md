---
name: database-skill
description: Design and manage database schemas, create tables, and handle migrations in a clean, scalable way.
---

# Database Skill

## Instructions

1. **Schema Design**
   - Identify core entities and relationships
   - Define primary keys and foreign keys
   - Normalize data where appropriate
   - Design schemas with future scalability in mind

2. **Table Creation**
   - Create tables with clear, consistent naming
   - Choose appropriate data types for each column
   - Apply constraints (NOT NULL, UNIQUE, DEFAULT)
   - Define indexes for frequently queried fields

3. **Migrations**
   - Create versioned, reversible migrations
   - Handle schema changes incrementally
   - Preserve existing data during schema evolution
   - Clearly document migration intent

4. **Relationships & Integrity**
   - Enforce referential integrity using foreign keys
   - Define cascade or restrict rules explicitly
   - Avoid orphaned or inconsistent records

5. **Environment Awareness**
   - Separate development, staging, and production schemas
   - Use environment-based configuration
   - Ensure migrations are safe to run multiple times

## Best Practices
- Keep schemas simple and readable
- Prefer explicit constraints over application-level assumptions
- Avoid premature optimization
- Use migrations for all schema changes
- Never edit production data manually
- Document schema decisions and trade-offs

## Example Structure (Conceptual)

```sql
-- users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- todos table
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
