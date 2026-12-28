# System Architecture

StayPilot AI uses a Turborepo TypeScript monorepo with a Next.js App Router frontend, an API Gateway, and 8 domain microservices communicating synchronously over REST and asynchronously via Redis + BullMQ.

```
[Client Browser]
      │
      ▼
[Nginx Reverse Proxy (:80/:443)]
      ├── /         ──▶ [Next.js Frontend (:3000)]
      └── /api/v1/* ──▶ [API Gateway (:4000)]
                              ├── /auth          ──▶ auth-service (:4001)
                              ├── /properties    ──▶ property-service (:4002)
                              ├── /residents     ──▶ resident-service (:4003)
                              ├── /billing       ──▶ billing-service (:4004)
                              ├── /tickets       ──▶ ticket-service (:4005)
                              ├── /notifications ──▶ notification-service (:4006)
                              ├── /ai            ──▶ ai-agent-service (:4007)
                              └── /documents     ──▶ document-service (:4008)
```
