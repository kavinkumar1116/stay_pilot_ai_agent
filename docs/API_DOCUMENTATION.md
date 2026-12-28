# API Documentation

All external API traffic enters through the API Gateway on port `4000` under `/api/v1/*`.
- OpenAPI summary endpoint: `GET http://localhost:4000/api/docs`
- Every service exposes `GET /health` for liveness checks.
- Protected routes require `Authorization: Bearer <accessToken>`.
