# Football Hub

A full-stack football community platform where fans can connect, share posts, vote on polls, follow live matches, and chat with an AI assistant about football.

---

## Frontend

### Tech Stack

- **React 19** with TypeScript
- **Vite** (dev server on port 5000)
- **TanStack Router** for file-based routing with code splitting
- **TanStack React Query** for server state management
- **Zustand** for client state management
- **Tailwind CSS** for styling
- **Framer Motion** & **GSAP** for animations
- **React Hook Form** + **Zod** for form validation
- **Radix UI** for accessible UI primitives
- **Google OAuth** for social login
- **React Email** for email templates
- **Swiper** for carousels
- **React Three Fiber** + **Drei** for 3D elements

### Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero section, features, carousel, and about section |
| `/login` | Email/password login + Google OAuth |
| `/signup` | User registration with email verification |
| `/verification` | Email verification code input |
| `/posts` | Feed of accepted posts with infinite scroll, create/edit posts, comments, likes |
| `/polls` | Active and finished polls with voting, tabbed view |
| `/matches` | Live football matches from API-Sports |
| `/rooms` | Match room hub: active rooms, today's fixtures, prediction leaderboard |
| `/room/:fixtureId` | Live match room: fan chat, reactions, predictions, and room polls |
| `/match/:id` | Individual match details |
| `/prediction/:id` | Match predictions |
| `/footballAi` | AI chat assistant for football questions |
| `/admin` | Admin dashboard with user/post stats and moderation tabs |
| `/editProfile` | User profile editor |

### Key Features

- **Infinite scroll** on posts and polls feeds
- **Real-time-like post moderation** (pending/accepted/refused statuses)
- **Poll system** with voting, expiration, and results display
- **Match rooms** with live fan chat, emoji reactions, result predictions, room-scoped polls, and a prediction leaderboard
- **Google OAuth** integration alongside email/password auth
- **GSAP animations** on the landing page (staggered hero reveal)
- **3D elements** via React Three Fiber

### Scripts

```bash
npm run dev       # Start dev server on port 5000
npm run build     # Build for production
npm run test      # Run tests with Vitest
npm run email     # Start React Email dev server
```

---

## Backend

### Tech Stack

- **Hono** (lightweight web framework, running on Node.js)
- **Prisma** ORM with PostgreSQL (assumed)
- **TypeScript**
- **bcrypt** for password hashing
- **JWT** (access + refresh tokens) for authentication
- **Zod** + `@hono/zod-validator` for request validation
- **Google Auth Library** for OAuth token verification
- **OpenAI SDK** (via HuggingFace router) for AI chat
- **Resend** for transactional emails
- **Axios** for external API calls (Football API-Sports)

### API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/signup` | Register with email/password |
| `POST` | `/api/signup/google` | Register via Google OAuth |
| `POST` | `/api/login` | Login with email/password |
| `POST` | `/api/login/google` | Login via Google OAuth |
| `POST` | `/api/logout` | Clear tokens and session |
| `POST` | `/api/refresh` | Refresh access token |
| `PUT` | `/api/user/:id` | Update user profile |
| `POST` | `/api/adduser` | Create a new user |
| `DELETE` | `/api/deleteuser/:id` | Delete own account |
| `DELETE` | `/api/deleteUserByAdmin/:id` | Admin: delete any user |
| `GET` | `/api/getusers` | List all users |
| `GET` | `api/usersInfo` | User stats (total, admins, new this month) |
| `POST` | `/posts/addpost` | Create a post |
| `PUT` | `/posts/updatePost/:id` | Update a post |
| `DELETE` | `/posts/deletePost/:id` | Delete a post |
| `GET` | `/posts/pendingPosts` | Get pending posts (admin) |
| `GET` | `/posts/acceptedPosts/:cursor` | Get accepted posts (paginated) |
| `GET` | `/posts/ownPosts/:id/:cursor` | Get user's own posts |
| `GET` | `/posts/allposts/:page` | Get all posts (admin) |
| `GET` | `/posts/postsInfo` | Post stats (accepted/pending/refused counts) |
| `PATCH` | `/posts/patchPostStatus/:id` | Update post status (admin) |
| `POST` | `/comments/addComment` | Add a comment to a post |
| `GET` | `/comments/postComments/:id` | Get comments for a post |
| `DELETE` | `/comments/deleteComment/:id` | Delete a comment |
| `POST` | `/polls/addPoll` | Create a poll |
| `GET` | `/polls/getPolls/:cursor` | Get active polls (paginated) |
| `POST` | `/polls/vote/:pollId` | Vote on a poll |
| `PATCH` | `/polls/expirePoll/:pollId` | Expire a poll |
| `DELETE` | `/polls/deletePoll/:pollId` | Delete a poll |
| `GET` | `/polls/getVotes/:cursor` | Get expired polls with vote counts |
| `GET` | `/likes/getLikes/:postId` | Get like status and count |
| `POST` | `/likes/addLike/:postId` | Like a post |
| `DELETE` | `/likes/removeLike/:postId` | Unlike a post |
| `GET` | `/matches/` | Fetch matches by date (API-Sports) |
| `GET` | `/matches/prediction/:id` | Fetch match prediction |
| `GET` | `/matches/match/:id` | Fetch match details |
| `POST` | `/rooms/open` | Open or join the room for a fixture |
| `GET` | `/rooms/active` | List the latest active rooms |
| `GET` | `/rooms/leaderboard` | Top prediction leaderboard |
| `GET` | `/rooms/:fixtureId` | Load room detail (messages, polls, predictions, participants) |
| `POST` | `/rooms/:fixtureId/messages` | Send a chat message or reaction |
| `POST` | `/rooms/:fixtureId/prediction` | Submit or change a match prediction |
| `POST` | `/rooms/:fixtureId/polls` | Create a room-local poll |
| `POST` | `/rooms/:fixtureId/polls/:pollId/vote` | Vote on a room-local poll |
| `POST` | `/chat/api/ask` | Ask AI football question (protected) |
| `POST` | `/email/verification` | Send verification email |
| `POST` | `/email/verify` | Verify email code |

### Authentication

- Access tokens stored in HTTP-only cookies (1 hour expiry)
- Refresh tokens stored in HTTP-only cookies (7 day expiry)
- CSRF protection on `/api/*` routes
- Auth middleware for protected routes (`/chat/*`)
- Google OAuth token verification via `google-auth-library`

### Database Models (Prisma)

- **User** - email, password, name, image, role (user/admin), friend list, verification status, provider (local/google)
- **Post** - content, image, author, status (pending/accepted/refused)
- **Comment** - content, author, post
- **Poll** - content, options, author, expiration status, optional room and closing time
- **Vote** - option, poll, voter
- **Like** - post, liker
- **MatchRoom** - fixture info (teams, logos, league, kickoff, status, scores), sync timestamp
- **RoomMember** - room membership and last-seen timestamp
- **RoomMessage** - chat message or reaction, author, room
- **MatchPrediction** - predicted outcome (home/draw/away), points, settled flag
- **RefreshToken** - token, user
- **VerificationCode** - code, expiration

### Scripts

```bash
npm run dev       # Start dev server with tsx watch on port 4000
npm run build     # Compile TypeScript
npm run start     # Run compiled JS
```

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL database
- API-Sports key (for live matches)
- Google OAuth client ID
- Resend API key (for emails)
- HuggingFace API key (for AI chat)
- JWT_SECRET and REFRESH_SECRET environment variables

### Environment Variables

Create `.env` files in both `frontend/` and `backend/` directories.

**Backend** (`backend/.env`):
```
DATABASE_URL=postgresql://...
JWT_SECRET=your_jwt_secret
REFRESH_SECRET=your_refresh_secret
API_KEY=your_api_sports_key
RESEND_API_KEY=your_resend_key
HUGGINGFACE_API_KEY=your_huggingface_key
```

**Frontend** (`frontend/.env`):
```
VITE_CLIENT_ID=your_google_oauth_client_id
```

### Installation

```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev

# Frontend (in a separate terminal)
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5000` and the backend on `http://localhost:4000`.
