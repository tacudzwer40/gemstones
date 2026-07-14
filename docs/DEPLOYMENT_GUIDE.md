# Deployment guide

## AWS
- Provision an ECS or EC2 environment in eu-west-2.
- Use RDS PostgreSQL and ElastiCache Redis.
- Store secrets in AWS Secrets Manager.
- Front the app behind an Application Load Balancer and CloudFront.

## Cloudflare
- Enable DNS, SSL/TLS, and WAF rules.
- Configure geo-based restrictions so only Egypt and non-African countries can access the site.
- Enable rate limiting and bot mitigation.

## Docker Compose
```bash
docker compose up --build
docker compose down
```
