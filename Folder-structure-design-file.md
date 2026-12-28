Act as a Senior Software Architect and DevOps Engineer.

Create a production-ready, scalable folder structure for an AI-powered PG (Paying Guest) Management SaaS application named "StayPilot AI".

I am a Full Stack Developer with experience in React.js, Node.js, Next.js, TypeScript, PostgreSQL and AWS.

## 1. Project Requirements

Build a multi-tenant SaaS application for PG owners, wardens and residents.

This is an internal PG management application, not a public room-booking marketplace.

## 2. Technology Stack

Frontend:
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Redux Toolkit
- TanStack Query
- Axios

Backend:
- Node.js
- Express.js
- TypeScript
- REST APIs
- Microservices Architecture
- API Gateway
- JWT Authentication
- Role-Based Access Control (RBAC)
- Multi-Tenant Data Isolation
- Zod Validation

Database:
- PostgreSQL
- Prisma ORM
- pgvector
- Service-owned database schemas

AI Integration:
- LLM Provider Abstraction
- Google Gemini
- Ollama
- AI Agents
- RAG (Retrieval-Augmented Generation)
- MCP (Model Context Protocol)
- Embeddings
- Vector Search
- Prompt Management
- AI Tool Calling

Infrastructure:
- Docker
- Docker Compose
- Redis
- BullMQ
- Turborepo
- GitHub Actions
- AWS EC2
- AWS S3 (optional)
- Low-cost deployment architecture

## 3. Microservices

Create the following independent microservices:

1. API Gateway
2. Authentication Service
3. Property Service
4. Resident Service
5. Billing Service
6. Ticket Service
7. Notification Service
8. AI Agent Service
9. Document Service

Each microservice must have:
- Independent package.json
- Independent Dockerfile
- Independent tsconfig.json
- Environment configuration
- Controllers
- Routes
- Services
- Repositories
- Models
- Middleware
- Validators
- DTOs
- Interfaces
- Utilities
- Database configuration
- Error handling
- Logging
- Unit tests
- Integration tests
- Health check endpoints

## 4. Core Business Modules

Property Management:
- Property management
- Floor management
- Room management
- Bed management
- Bed availability

Resident Management:
- Resident onboarding
- Resident profiles
- Bed allocation
- Check-in
- Check-out
- Resident history
- Document verification

Billing Management:
- Rent configuration
- Monthly invoice generation
- Payment tracking
- Pending rent
- Security deposits
- Payment history

Ticket Management:
- Complaint registration
- Maintenance requests
- Ticket assignment
- Ticket priority
- Ticket status
- AI-based ticket classification

Notification Management:
- Rent reminders
- Payment notifications
- Maintenance updates
- Email notifications
- In-app notifications
- Background jobs

AI Agent Management:
- Owner AI assistant
- Natural language database queries through authorized tools
- Occupancy analysis
- Revenue analysis
- Pending rent analysis
- Ticket classification
- Reminder message generation
- Property policy Q&A
- RAG-based document retrieval
- MCP tools
- Tenant-aware tool execution
- AI conversation history
- Token usage tracking
- Prompt version management

Document Management:
- Document upload
- Document parsing
- Text extraction
- Text chunking
- Embedding generation
- Vector storage
- Document retrieval

## 5. Monorepo Structure

Use a Turborepo-based monorepo with the following top-level directories:

staypilot-ai/
├── apps/
│   └── frontend/
├── services/
│   ├── api-gateway/
│   ├── auth-service/
│   ├── property-service/
│   ├── resident-service/
│   ├── billing-service/
│   ├── ticket-service/
│   ├── notification-service/
│   ├── ai-agent-service/
│   └── document-service/
├── packages/
│   ├── shared-types/
│   ├── shared-utils/
│   ├── shared-validation/
│   ├── shared-errors/
│   ├── shared-logger/
│   ├── shared-auth/
│   ├── eslint-config/
│   └── typescript-config/
├── infrastructure/
│   ├── docker/
│   ├── database/
│   ├── redis/
│   ├── nginx/
│   └── aws/
├── docs/
├── scripts/
├── tests/
├── .github/
├── docker-compose.yml
├── docker-compose.dev.yml
├── package.json
├── turbo.json
├── pnpm-workspace.yaml
├── .env.example
├── .gitignore
└── README.md

## 6. Architecture Requirements

- Follow Clean Architecture and modular design.
- Follow SOLID principles.
- Use dependency injection where appropriate.
- Maintain independent service boundaries.
- Do not directly access another service's database tables.
- Use REST APIs for synchronous communication.
- Use Redis and BullMQ for asynchronous background jobs.
- Design event processing with retries and idempotency.
- Implement centralized authentication and authorization.
- Implement tenant isolation using tenantId.
- Include tenant-aware AI retrieval and tool execution.
- Implement centralized error handling and structured logging.
- Include environment-specific configuration.
- Include API documentation using Swagger/OpenAPI.
- Keep shared packages lightweight.
- Avoid unnecessary architectural complexity.

## 7. Database Architecture

Initially use one PostgreSQL instance with separate schemas and restricted database roles for each service.

Enable pgvector for the AI and document services.

Include:
- Prisma schema per service
- Database migrations
- Seed scripts
- Database initialization scripts
- Tenant isolation
- Indexing strategy
- Audit logging

## 8. Deployment Requirements

Initially deploy the entire application on a single AWS EC2 instance using Docker Compose to minimize infrastructure costs.

Use:
- Nginx reverse proxy
- Next.js frontend container
- Individual backend service containers
- PostgreSQL container
- Redis container

Keep the architecture ready for future migration to:
- Amazon ECS
- Amazon RDS
- Amazon ElastiCache
- Amazon S3

Do not require a separate EC2 instance for every microservice.

## 9. Service Ports

- Frontend: 3000
- API Gateway: 4000
- Auth Service: 4001
- Property Service: 4002
- Resident Service: 4003
- Billing Service: 4004
- Ticket Service: 4005
- Notification Service: 4006
- AI Agent Service: 4007
- Document Service: 4008
- PostgreSQL: 5432
- Redis: 6379

## 10. Frontend Folder Structure

Create a feature-based Next.js App Router architecture including:

- Authentication
- Dashboard
- Properties
- Rooms
- Beds
- Residents
- Billing
- Payments
- Tickets
- Notifications
- AI Assistant
- Documents
- Reports
- Settings
- Tenant management
- Role and permission management

Include reusable components, hooks, API clients, services, types, utilities, state management, layouts, route protection and loading/error states.

## 11. AI Agent Folder Structure

Provide a detailed structure for:

- agents/
- providers/
- prompts/
- tools/
- mcp/
- rag/
- embeddings/
- vector-store/
- document-processing/
- orchestration/
- memory/
- guardrails/
- evaluations/
- token-usage/
- repositories/
- controllers/
- routes/
- services/

Implement an LLM provider abstraction so that Gemini and Ollama can be switched using environment variables.

AI agents must access business data through authorized service APIs or approved tools, not unrestricted database queries.

## 12. Documentation

Create a docs/ directory containing:

- PROJECT_OVERVIEW.md
- SYSTEM_ARCHITECTURE.md
- FOLDER_STRUCTURE.md
- MICROSERVICES.md
- DATABASE_DESIGN.md
- API_DOCUMENTATION.md
- AI_AGENT_ARCHITECTURE.md
- RAG_ARCHITECTURE.md
- MCP_INTEGRATION.md
- MULTI_TENANCY.md
- SECURITY.md
- LOCAL_SETUP.md
- DOCKER_SETUP.md
- AWS_DEPLOYMENT.md
- DEVELOPMENT_ROADMAP.md
- ENVIRONMENT_VARIABLES.md
- TESTING_STRATEGY.md

## 13. Expected Output

1. Generate the complete folder structure in tree format.
2. Explain the responsibility of every major directory.
3. Provide the complete internal folder structure of each microservice.
4. Provide the complete frontend folder structure.
5. Provide the detailed AI agent, RAG and MCP folder structure.
6. Create all required configuration files.
7. Generate working starter boilerplate for every service.
8. Configure pnpm workspaces and Turborepo.
9. Configure Docker and Docker Compose.
10. Configure PostgreSQL with pgvector and Redis.
11. Configure API Gateway routing.
12. Configure environment variables.
13. Configure ESLint, Prettier and TypeScript.
14. Include basic health check APIs.
15. Provide commands to install and run the entire application locally.

## 14. Important Instructions

- Start by creating the folder structure and foundational configuration.
- Do not implement complete business logic yet.
- Do not add unnecessary dependencies.
- Do not use hardcoded credentials or API keys.
- Do not create empty placeholder files unnecessarily.
- Use consistent naming conventions.
- Ensure every service can run independently.
- Ensure the entire application can run using Docker Compose.
- Keep the initial architecture cost-effective.
- Follow production-quality coding standards.
- Make the architecture suitable for future SaaS scaling.
- Generate the actual files and directories, not just an explanation.
- Work phase by phase and verify the setup before proceeding to business feature implementation.