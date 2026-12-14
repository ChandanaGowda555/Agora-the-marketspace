# Backend API Structure - Complete Reference

## Folder Structure Created
```
src/app/api/
├── helpers/
│   ├── auth.ts           - Authentication utilities
│   ├── db.ts             - Database operations
│   ├── response.ts       - Response formatting
│   └── validation.ts     - Input validation
│
├── auth/
│   ├── login/route.ts     - POST /api/auth/login
│   ├── logout/route.ts    - POST /api/auth/logout
│   ├── register/route.ts  - POST /api/auth/register
│   └── session/route.ts   - GET /api/auth/session
│
├── profile/
│   └── route.ts           - GET/POST /api/profile
│
├── organizations/
│   └── route.ts           - GET/PUT /api/organizations
│
├── projects/
│   ├── route.ts           - GET/POST /api/projects
│   └── [id]/route.ts      - GET/PUT/DELETE /api/projects/[id]
│
├── services/
│   ├── route.ts           - GET/POST /api/services
│   └── [id]/route.ts      - GET/PUT/DELETE /api/services/[id]
│
├── messages/
│   └── route.ts           - GET/POST /api/messages
│
├── notifications/
│   └── route.ts           - GET/POST /api/notifications
│
├── bookmarks/
│   └── route.ts           - GET/POST/DELETE /api/bookmarks
│
└── admin/
    ├── users/route.ts     - GET /api/admin/users
    └── approvals/route.ts - GET /api/admin/approvals
```

## API Endpoints Reference

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/register` - Register
- `GET /api/auth/session` - Get current session

### Profile & Organization
- `GET /api/profile` - Get profile
- `POST /api/profile` - Update profile (FIXES PROFILE BUG)
- `GET /api/organizations` - Get org details
- `PUT /api/organizations` - Update org

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/[id]` - Get project
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Services
- `GET /api/services` - List services
- `POST /api/services` - Create service
- `GET /api/services/[id]` - Get service
- `PUT /api/services/[id]` - Update service
- `DELETE /api/services/[id]` - Delete service

### Messages
- `GET /api/messages` - List messages
- `POST /api/messages` - Send message

### Notifications
- `GET /api/notifications` - List notifications
- `POST /api/notifications` - Mark as read

### Bookmarks
- `GET /api/bookmarks` - List bookmarks
- `POST /api/bookmarks` - Create bookmark
- `DELETE /api/bookmarks` - Delete bookmark

### Admin
- `GET /api/admin/users` - List all users
- `GET /api/admin/approvals` - List KYB approvals

## All Endpoints Return Standard Format

```json
{
  "success": true/false,
  "data": {...},
  "message": "Human readable message",
  "error": "Error message if failed"
}
```

## How to Use from Frontend

### Example: Update Profile
```typescript
const response = await fetch('/api/profile', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    kyb_status: 'completed',
    profile_completion: 75,
  })
});
const result = await response.json();
if (result.success) {
  console.log('Profile updated:', result.data);
}
```

### Example: Create Project
```typescript
const response = await fetch('/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My Project',
    description: 'Project description',
    budget_range: '$10k - $20k',
    timeline: '2-3 months'
  })
});
const result = await response.json();
if (result.success) {
  console.log('Project created:', result.data);
}
```

## Authentication Flow

1. User logs in via `POST /api/auth/login`
2. Session is stored
3. Each request checks session via `getAuthUser()`
4. Unauth requests return 401 error

## Phase 2: Migration Tasks

Next, we need to update:
1. Onboarding page to use `/api/profile` 
2. Projects page to use `/api/projects`
3. Services page to use `/api/services`
4. All other components similarly

## Status: COMPLETE ✅
- Backend structure created
- All API routes created
- Helpers for auth, db, response
- Ready for frontend migration
