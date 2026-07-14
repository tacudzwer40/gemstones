# Database design notes

## Core entities
- users: id, email, password_hash, role, is_verified, created_at, updated_at
- products: id, name, category, price, status, metadata
- investments: id, user_id, product_id, amount, status, created_at
- posts: id, author_id, title, body, status, created_at
- comments: id, post_id, author_id, body, parent_id, created_at
- likes: id, post_id, user_id, created_at
- messages: id, sender_id, receiver_id, body, read_at, created_at
- analytics_events: id, user_id, event_name, metadata, created_at
- audit_logs: id, actor_id, action, target_type, target_id, metadata, created_at

## Relationships
- users -> investments (1:n)
- products -> investments (1:n)
- users -> posts (1:n)
- posts -> comments (1:n)
- posts -> likes (1:n)
- users -> messages (1:n as sender or receiver)
- users -> analytics_events (1:n)
- users -> audit_logs (1:n)

## Notes
- Use PostgreSQL with Prisma.
- Add indexes on email, role, product category, and created_at.
- Enforce row-level policies in later phases.
