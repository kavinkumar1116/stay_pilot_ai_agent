# AWS Deployment (Cost-Effective Single EC2)

Initial production deployment runs the entire Docker Compose stack on a single AWS EC2 instance behind Nginx (`infrastructure/nginx/`), minimizing cost.

## Future Migration Path
- Compute: Docker Compose → Amazon ECS (Fargate)
- Database: Postgres container → Amazon RDS for PostgreSQL (with pgvector)
- Cache/Queue: Redis container → Amazon ElastiCache
- Storage: Local uploads volume → Amazon S3
