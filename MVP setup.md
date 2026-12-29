Act as a Senior Full Stack Developer, UI/UX Designer, Database Architect and Backend Engineer.

Develop the MVP of "StayPilot AI", a multi-tenant PG (Paying Guest) Management SaaS application.

The application must have a fully functional frontend, backend, JWT authentication, role-based authorization, and persistent PostgreSQL database storage.

IMPORTANT:
- Implement only the core PG management functionality.
- Do not implement AI agents, LLM, RAG, MCP, chatbots or AI-powered features now.
- AI functionality is planned for future development.
- Do not use mock data, hardcoded business data or localStorage for permanent data storage.
- All business data must be properly saved and retrieved from PostgreSQL.
- Build working functionality, not just static UI screens.
- Use the existing microservices monorepo architecture.

==================================================
1. TECHNOLOGY STACK
==================================================

Frontend:
- Next.js (App Router)
- React.js
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide React Icons
- TanStack Query
- React Hook Form
- Zod
- Axios
- Recharts (dashboard charts)

Backend:
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Access Token and Refresh Token
- Role-Based Access Control (RBAC)
- Zod Validation
- bcrypt or Argon2
- Swagger/OpenAPI

Infrastructure:
- Docker
- Docker Compose
- Turborepo
- pnpm Workspaces
- Redis (only where required)

==================================================
2. APPLICATION ROLES
==================================================

Implement three user roles.

A. Super Admin
- Manage all PG owners
- Manage tenants
- Activate/deactivate tenants
- View platform-level dashboard
- Manage subscription status (basic configuration only)

B. PG Owner
- Manage PG properties
- Manage PG residents
- Manage rooms and beds
- Configure rent
- Generate invoices
- Record payments
- Track pending payments
- Manage staff
- View reports
- Manage property settings

C. PG Resident (PG People)
- Login to personal dashboard
- View personal profile
- View assigned room and bed
- View monthly rent
- View invoices
- View payment history
- View pending dues
- Change password

Residents must not access owner administration screens or other residents' data.

==================================================
3. AUTHENTICATION & AUTHORIZATION
==================================================

Develop the following authentication screens:

- Owner Login
- Resident Login
- Super Admin Login
- Owner Registration
- Forgot Password
- Reset Password
- Change Password

Login UI:
- Modern split-screen layout
- StayPilot branding
- Email/Phone input
- Password input
- Show/hide password
- Remember me
- Login button
- Form validation
- Loading indicator
- Error messages

Authentication functionality:
- Secure password hashing
- JWT access token
- Refresh token rotation
- Secure HttpOnly cookies
- Authentication middleware
- Role-based authorization middleware
- Tenant-based authorization middleware
- Logout
- Session expiration
- Protected frontend routes
- Automatic token refresh
- Rate limiting
- Account activation status
- Secure password reset flow

After successful login, redirect users to their respective dashboards.

==================================================
4. OWNER APPLICATION MENU
==================================================

Create a responsive sidebar navigation with the following menus.

Dashboard

Masters
  ├── PG Property Master
  ├── Floor Master
  ├── Room Type Master
  ├── Amenities Master
  ├── Rent Type Master
  ├── Payment Mode Master
  └── Expense Category Master

PG People Management
  ├── Resident List
  ├── Add Resident
  ├── Resident Admission
  ├── Bed Allocation
  ├── Resident Checkout
  └── Resident History

Room Management
  ├── Room List
  ├── Add Room
  ├── Bed Management
  ├── Room Availability
  └── Occupancy Overview

Rent Management
  ├── Rent Configuration
  ├── Resident Rent Assignment
  ├── Security Deposit
  ├── Rent Due Tracker
  └── Rent History

Billing Management
  ├── Invoice List
  ├── Generate Invoice
  ├── Payment Collection
  ├── Pending Payments
  ├── Payment History
  └── Refund Management

Reports
  ├── Occupancy Report
  ├── Monthly Revenue Report
  ├── Pending Rent Report
  └── Resident Report

User Management
  ├── Staff List
  ├── Add Staff
  └── Roles & Permissions

Settings
  ├── Property Settings
  ├── Owner Profile
  └── Security Settings

Only display menus according to the authenticated user's role and permissions.

==================================================
5. RESIDENT APPLICATION MENU
==================================================

Create a separate resident dashboard and navigation.

Dashboard
My Profile
My Room
My Rent
My Invoices
Payment History
Change Password
Logout

Residents can view only their own information.

==================================================
6. DASHBOARD UI
==================================================

Develop a professional SaaS dashboard.

Owner dashboard must display:

Summary cards:
- Total Properties
- Total Rooms
- Total Beds
- Occupied Beds
- Available Beds
- Total Residents
- Monthly Revenue
- Pending Rent
- Overdue Invoices

Charts:
- Monthly Revenue Trend
- Occupancy Percentage
- Paid vs Pending Invoices
- Monthly Resident Admissions

Dashboard tables:
- Recent Residents
- Recent Payments
- Pending Rent Collection
- Upcoming Rent Due Dates
- Recently Generated Invoices

All dashboard statistics must be calculated from actual database records.

Provide property and month/year filters.

==================================================
7. MASTER MANAGEMENT
==================================================

Implement complete CRUD functionality for all master modules.

A. PG Property Master

Fields:
- Property Name
- Property Code
- Owner Name
- Contact Number
- Email
- Address
- City
- State
- PIN Code
- Property Type
- Total Floors
- Status
- Created Date

B. Floor Master

Fields:
- Property
- Floor Number
- Floor Name
- Description
- Status

C. Room Type Master

Fields:
- Room Type Name
- Sharing Capacity
- AC / Non-AC
- Description
- Status

Examples:
- Single Sharing
- Double Sharing
- Triple Sharing
- Four Sharing

D. Amenities Master

Fields:
- Amenity Name
- Description
- Status

E. Rent Type Master

Fields:
- Rent Type Name
- Billing Frequency
- Description
- Status

F. Payment Mode Master

Fields:
- Payment Mode Name
- Status

Examples:
- Cash
- UPI
- Bank Transfer
- Card

Each master screen must include:
- Add
- View
- Edit
- Activate/Deactivate
- Search
- Filter
- Pagination
- Form validation
- Confirmation dialog
- Success/error notifications

==================================================
8. PG PEOPLE MANAGEMENT
==================================================

Develop a complete resident management module.

A. Add Resident

Fields:
- Auto-generated Resident ID
- Full Name
- Profile Photo
- Date of Birth
- Gender
- Mobile Number
- Email Address
- Emergency Contact Name
- Emergency Contact Number
- Permanent Address
- Occupation
- Company/College Name
- Joining Date
- Expected Checkout Date
- Property
- Floor
- Room
- Bed
- Monthly Rent
- Security Deposit
- Resident Status
- Notes

Resident statuses:
- Active
- Inactive
- Checked Out
- Pending Admission

B. Resident List

Display:
- Resident ID
- Name
- Mobile Number
- Property
- Room Number
- Bed Number
- Joining Date
- Monthly Rent
- Payment Status
- Resident Status
- Actions

Actions:
- View Profile
- Edit Profile
- Allocate Bed
- Transfer Room
- Checkout Resident
- View Billing History

C. Resident Profile

Create a detailed profile page with tabs:
- Personal Information
- Room Allocation
- Rent Details
- Invoice History
- Payment History
- Admission History

D. Resident Admission

Implement a complete admission workflow:
1. Register resident.
2. Select property.
3. Select available room.
4. Select available bed.
5. Configure rent and deposit.
6. Confirm admission.
7. Save allocation and resident records.
8. Update bed occupancy.

E. Resident Checkout

- Checkout date
- Pending rent
- Deposit amount
- Refund amount
- Deduction amount
- Checkout remarks
- Confirmation

After checkout:
- Close active bed allocation.
- Mark bed as available.
- Update resident status.
- Preserve billing and allocation history.

==================================================
9. ROOM MANAGEMENT
==================================================

A. Room Creation

Fields:
- Property
- Floor
- Room Number
- Room Type
- Bed Capacity
- Default Monthly Rent
- Amenities
- Room Status

Room statuses:
- Available
- Partially Occupied
- Fully Occupied
- Maintenance
- Inactive

B. Bed Management

Fields:
- Property
- Room
- Bed Number
- Bed Code
- Bed Status
- Assigned Resident

Bed statuses:
- Available
- Occupied
- Maintenance
- Inactive

C. Room Availability UI

Create a visual room grid.

Example:

Room 101
Bed 1: Occupied
Bed 2: Available
Bed 3: Occupied

Room 102
Bed 1: Available
Bed 2: Available

Use status colors:
- Green: Available
- Blue: Occupied
- Orange: Partially occupied room
- Red: Fully occupied room
- Gray: Inactive or maintenance

Prevent:
- Duplicate room numbers within the same property.
- Duplicate bed numbers within the same room.
- Multiple active residents assigned to the same bed.
- Allocation of unavailable beds.
- Allocation beyond room capacity.

Use database transactions for bed allocation and room transfers.

==================================================
10. RENT MANAGEMENT
==================================================

Implement the following rent functionality.

A. Rent Configuration

Fields:
- Property
- Room Type
- Monthly Rent
- Security Deposit
- Billing Day
- Due Day
- Late Fee (optional)
- Effective From
- Status

B. Resident Rent Assignment

- Resident
- Room
- Monthly Rent
- Security Deposit
- Rent Start Date
- Billing Cycle
- Due Date
- Discount
- Rent Status

Allow individual rent overrides.

C. Rent History

Maintain historical rent changes.

Do not overwrite historical rent information.

D. Rent Due Tracker

Display:
- Resident Name
- Room Number
- Billing Month
- Rent Amount
- Additional Charges
- Discount
- Paid Amount
- Outstanding Amount
- Due Date
- Payment Status

==================================================
11. BILLING MANAGEMENT
==================================================

A. Invoice Generation

Support:
- Individual invoice generation
- Bulk monthly invoice generation
- Additional charges
- Discounts
- Late fees
- Invoice notes
- Invoice due date

Invoice fields:
- Invoice Number
- Tenant ID
- Property ID
- Resident ID
- Billing Month
- Billing Year
- Base Rent
- Additional Charges
- Discount
- Late Fee
- Total Amount
- Paid Amount
- Outstanding Amount
- Invoice Date
- Due Date
- Invoice Status

Invoice statuses:
- Draft
- Unpaid
- Partially Paid
- Paid
- Overdue
- Cancelled

Prevent duplicate monthly rent invoices for the same resident and billing period.

B. Payment Collection

Fields:
- Payment Reference Number
- Resident
- Invoice
- Payment Date
- Payment Amount
- Payment Mode
- Transaction Reference
- Remarks
- Received By

Support:
- Full payment
- Partial payment
- Multiple payments against one invoice
- Payment receipt
- Payment history

Automatically update invoice balances after payment.

C. Security Deposit Management

- Deposit Required
- Deposit Collected
- Deposit Collection Date
- Deposit Deductions
- Deposit Refund
- Refund Date
- Deposit Status

D. Invoice Details

Provide:
- View invoice
- Print invoice
- Download PDF invoice
- Record payment
- View payment history

E. Payment Rules

- Never mark an invoice as paid without a valid payment record.
- Prevent duplicate payment submissions.
- Prevent payment exceeding outstanding balance unless credit handling is explicitly implemented.
- Use database transactions.
- Maintain financial audit history.
- Use decimal database types for monetary values.
- Never use floating-point calculations for money.

==================================================
12. UI/UX DESIGN REQUIREMENTS
==================================================

Design a modern, professional SaaS application.

Design style:
- Clean and minimal
- Professional enterprise dashboard
- Light theme
- White and light gray backgrounds
- Indigo/blue primary color
- Consistent typography
- Rounded cards
- Subtle shadows
- Consistent spacing
- Lucide icons
- Responsive design

Main layout:
- Collapsible left sidebar
- Top navigation bar
- Property selector
- Breadcrumb navigation
- User profile dropdown
- Logout option
- Main content area

Every management screen must include:
- Page title
- Breadcrumb
- Add button
- Search input
- Filter controls
- Responsive data table
- Pagination
- Status badges
- View/Edit actions
- Empty states
- Loading skeletons
- Error states
- Confirmation dialogs
- Toast notifications

Forms must include:
- Required field indicators
- Inline validation
- Clear field labels
- Save and Cancel buttons
- Disabled submit while saving
- Success and failure messages
- Unsaved changes warning where appropriate

Avoid creating static screens without working functionality.

==================================================
13. DATABASE DESIGN
==================================================

Use PostgreSQL with Prisma ORM.

Create properly normalized database tables.

Required entities:

- tenants
- users
- roles
- permissions
- user_roles
- role_permissions
- properties
- floors
- room_types
- amenities
- rooms
- room_amenities
- beds
- residents
- resident_allocations
- resident_checkout
- rent_types
- rent_configurations
- resident_rent_assignments
- resident_rent_history
- invoices
- invoice_items
- payments
- payment_allocations
- security_deposits
- deposit_transactions
- payment_modes
- audit_logs
- refresh_tokens
- password_reset_tokens

For business tables, include appropriate fields:
- id
- tenant_id
- created_at
- updated_at
- created_by
- updated_by
- status

Use:
- UUID primary keys
- Foreign key relationships
- Unique constraints
- Database indexes
- Decimal monetary fields
- UTC timestamps
- Soft deletion where appropriate
- Database migrations
- Transactional updates

Ensure proper tenant isolation.

Never trust tenant_id supplied by the frontend. Resolve tenant identity from the authenticated session and authorized property access.

==================================================
14. MICROSERVICES ARCHITECTURE
==================================================

Use the existing monorepo structure.

Implement only the services required for the MVP.

Services:

1. API Gateway
   - Port 4000
   - Request routing
   - Authentication verification
   - Rate limiting
   - Request logging

2. Auth Service
   - Port 4001
   - Authentication
   - User management
   - Roles and permissions
   - JWT and refresh tokens

3. Property Service
   - Port 4002
   - Property master
   - Floor master
   - Room types
   - Amenities
   - Rooms
   - Beds

4. Resident Service
   - Port 4003
   - Resident management
   - Admission
   - Bed allocation
   - Room transfer
   - Checkout

5. Billing Service
   - Port 4004
   - Rent configuration
   - Invoice generation
   - Payments
   - Security deposits
   - Refunds
   - Billing reports

Frontend:
- Port 3000

Each service must contain:
- Controllers
- Routes
- Services
- Repositories
- Validators
- DTOs
- Middleware
- Configuration
- Prisma schema
- Error handling
- Logging
- Unit tests
- Integration tests
- Dockerfile
- Health check endpoint

Use REST APIs for inter-service communication.

Use one PostgreSQL instance with isolated service-owned schemas and restricted database access.

Do not directly access another service's tables.

For cross-service workflows such as admission and bed allocation, implement idempotency, retries and compensating actions to maintain data consistency.

==================================================
15. REST API REQUIREMENTS
==================================================

Create versioned REST APIs.

Authentication:
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
POST   /api/v1/auth/change-password
GET    /api/v1/auth/me

Properties:
GET    /api/v1/properties
POST   /api/v1/properties
GET    /api/v1/properties/:id
PATCH  /api/v1/properties/:id

Rooms:
GET    /api/v1/rooms
POST   /api/v1/rooms
GET    /api/v1/rooms/:id
PATCH  /api/v1/rooms/:id
GET    /api/v1/rooms/availability

Beds:
GET    /api/v1/beds
POST   /api/v1/beds
PATCH  /api/v1/beds/:id

Residents:
GET    /api/v1/residents
POST   /api/v1/residents
GET    /api/v1/residents/:id
PATCH  /api/v1/residents/:id
POST   /api/v1/residents/:id/admit
POST   /api/v1/residents/:id/allocate
POST   /api/v1/residents/:id/transfer
POST   /api/v1/residents/:id/checkout

Rent:
GET    /api/v1/rent-configurations
POST   /api/v1/rent-configurations
POST   /api/v1/residents/:id/rent
GET    /api/v1/rent/dues

Billing:
GET    /api/v1/invoices
POST   /api/v1/invoices
POST   /api/v1/invoices/generate-monthly
GET    /api/v1/invoices/:id
GET    /api/v1/invoices/:id/pdf

Payments:
GET    /api/v1/payments
POST   /api/v1/payments
GET    /api/v1/payments/:id

Dashboard:
GET    /api/v1/dashboard/summary
GET    /api/v1/dashboard/revenue
GET    /api/v1/dashboard/occupancy
GET    /api/v1/dashboard/pending-rent

Create additional APIs for all required master modules.

Use consistent API response formats, HTTP status codes, validation errors and request IDs.

Document all endpoints using Swagger.

==================================================
16. FRONTEND DEVELOPMENT
==================================================

Use feature-based folder organization.

src/
  app/
    (auth)/
    (owner)/
    (resident)/
    (super-admin)/
  components/
    ui/
    layout/
    forms/
    tables/
    charts/
  features/
    authentication/
    dashboard/
    masters/
    properties/
    rooms/
    beds/
    residents/
    rent/
    billing/
    payments/
    reports/
    users/
    settings/
  hooks/
  lib/
    api/
    auth/
    validation/
  services/
  types/
  utils/
  constants/

Implement:
- Protected routes
- Role-based navigation
- Centralized API client
- Authentication context
- TanStack Query caching
- API error handling
- Reusable data tables
- Reusable form components
- Reusable modal dialogs
- Server-side pagination
- Search and filters
- Query invalidation after mutations

All forms must connect to real backend APIs.

==================================================
17. SECURITY REQUIREMENTS
==================================================

Implement:
- Secure password hashing
- JWT signature verification
- Refresh token rotation
- HttpOnly secure cookies
- CSRF protection
- RBAC
- Tenant data isolation
- Input validation
- SQL injection prevention
- XSS protection
- CORS configuration
- Helmet security headers
- API rate limiting
- Authentication audit logs
- Sensitive data masking
- Environment-based secrets
- Secure error responses

Never expose password hashes, tokens or secrets in API responses or logs.

==================================================
18. DATABASE PERSISTENCE
==================================================

Every create, update, allocation, invoice and payment action must persist in PostgreSQL.

Data must remain available after:
- Page refresh
- Browser restart
- User logout and login
- Backend restart
- Docker container restart

Use persistent Docker volumes.

Provide:
- Prisma migrations
- Database initialization scripts
- Development seed scripts
- Environment configuration
- Database backup and restore instructions

Seed data must be limited to development environments.

Do not automatically insert demo business data in production.

==================================================
19. BUSINESS WORKFLOW
==================================================

Implement and verify this complete workflow:

1. Owner registers.
2. Tenant is created.
3. Owner logs in.
4. Owner creates a PG property.
5. Owner creates floors.
6. Owner creates room types.
7. Owner creates rooms and beds.
8. Owner registers a resident.
9. Owner allocates an available bed.
10. Owner configures monthly rent.
11. Owner generates a monthly invoice.
12. Owner records full or partial payment.
13. Invoice balance is updated.
14. Dashboard revenue is updated.
15. Resident logs in.
16. Resident views assigned room and rent.
17. Resident views invoices and payments.
18. Owner checks out resident.
19. Bed becomes available.
20. Historical records remain accessible.

==================================================
20. TESTING REQUIREMENTS
==================================================

Implement tests for:
- Owner registration
- Login and logout
- JWT expiration and refresh
- Invalid credentials
- Role-based access
- Tenant isolation
- Property CRUD
- Room creation
- Duplicate bed allocation prevention
- Concurrent bed allocation
- Resident admission
- Room transfer
- Resident checkout
- Invoice generation
- Duplicate invoice prevention
- Partial payment
- Full payment
- Duplicate payment prevention
- Deposit refund
- Dashboard calculations

Use:
- Vitest or Jest
- Supertest
- Playwright for critical frontend workflows

==================================================
21. DOCKER & LOCAL DEVELOPMENT
==================================================

Configure Docker Compose for:
- Frontend
- API Gateway
- Auth Service
- Property Service
- Resident Service
- Billing Service
- PostgreSQL
- Redis (if required)

Include:
- Persistent database volumes
- Internal Docker networking
- Health checks
- Environment variables
- Service dependencies
- Development hot reload
- Production Docker builds

Provide commands for:
- Installing dependencies
- Starting infrastructure
- Running migrations
- Seeding development data
- Starting all services
- Running tests
- Building production containers

==================================================
22. DEVELOPMENT PHASES
==================================================

Phase 1:
- Monorepo foundation
- Database setup
- Docker setup
- Authentication
- JWT
- RBAC
- Tenant isolation
- Login UI

Phase 2:
- Owner dashboard layout
- Sidebar navigation
- Property master
- Floor master
- Room type master
- Amenities master

Phase 3:
- Room management
- Bed management
- Availability dashboard
- Occupancy tracking

Phase 4:
- Resident management
- Admission
- Bed allocation
- Room transfer
- Checkout
- Resident login

Phase 5:
- Rent configuration
- Resident rent assignment
- Rent history
- Due tracking

Phase 6:
- Invoice generation
- Payment collection
- Partial payments
- Security deposits
- Refunds
- PDF invoices

Phase 7:
- Dashboard analytics
- Reports
- Resident dashboard
- Final UI improvements

Phase 8:
- Security testing
- Integration testing
- End-to-end testing
- Docker deployment
- Documentation

==================================================
23. FUTURE FEATURES — DO NOT IMPLEMENT NOW
==================================================

Keep the architecture extensible for future features:

- AI-powered owner assistant
- AI agents
- LLM integration
- RAG
- MCP
- AI occupancy prediction
- AI rent collection assistant
- AI document processing
- WhatsApp integration
- Automated notifications
- Online payment gateway
- Mobile application
- Advanced subscription billing

Do not create unnecessary AI services or AI dependencies during MVP development.

==================================================
24. FINAL DEVELOPMENT INSTRUCTIONS
==================================================

- Inspect the existing project structure before modifying files.
- Reuse existing configurations and shared packages.
- Do not recreate working modules unnecessarily.
- Implement complete frontend-to-backend integration.
- Implement actual database persistence.
- Do not use mock APIs or hardcoded dashboard values.
- Do not leave buttons without functionality.
- Do not leave unfinished TODO implementations in completed modules.
- Use reusable components and clean architecture.
- Follow SOLID principles.
- Maintain strict TypeScript typing.
- Use database transactions for critical business operations.
- Maintain tenant isolation throughout the application.
- Maintain audit history for financial operations.
- Use proper error handling and structured logging.
- Follow consistent naming conventions.
- Generate necessary migrations and API documentation.
- Test each module before moving to the next phase.
- Fix build, lint and TypeScript errors.
- Keep the application cost-effective for single EC2 deployment.
- Do not implement AI-powered functionality at this stage.

Start with Phase 1 and proceed sequentially through all phases.

Deliver a fully functional, production-oriented PG Management MVP with a polished UI, secure authentication, working APIs and persistent PostgreSQL database storage.