# MarketFlow: Authentication Module Report

**Project:** MarketFlow, an e-commerce marketplace backend (Amazon / Flipkart style)
**Module completed:** Module 1, Authentication and Session Management
**Author:** Aakash
**Repository:** github.com/AakashDiv/MarketFlow (branch `main`)

---

## 1. Summary

This report describes the authentication module of MarketFlow: what was built, how a request flows through the code, and how it was tested.

**Completed features**

| Feature | Status |
|---|---|
| User registration (customer / vendor) | Done |
| Login with password check | Done |
| Access token + refresh token (JWT) in httpOnly cookies | Done |
| Refresh-token rotation with reuse detection | Done |
| Logout (server-side session revocation) | Done |
| Protected route (profile) using JWT middleware | Done |
| Role-based access control middleware | Done (built, not yet used on a route) |
| Central error handling with custom error classes | Done |
| Request validation | Done |

**Not done yet** (see section 9): forgot / reset password, email verification, automated tests, rate-limit tuning.

---

## 2. Technology stack

| Purpose | Technology |
|---|---|
| Runtime / framework | Node.js, Express 5 |
| Database | MongoDB Atlas with Mongoose |
| Password hashing | bcrypt (10 salt rounds) |
| Tokens | jsonwebtoken (JWT) |
| Token hashing | Node `crypto` (SHA-256) |
| Security headers | helmet |
| Other middleware | cors, cookie-parser, morgan, express-rate-limit |

---

## 3. Project structure

```
MarketFlow/
├── server.js                  # starts DB + HTTP server, graceful shutdown
├── app.js                     # Express app, global middleware, route mounting
├── config/db/connection.js    # connectDB / disconnectDB
├── routes/auth/auth.route.js  # URL → middleware → controller mapping
├── controllers/auth/          # HTTP layer: read request, set/clear cookies, send response
├── services/auth/             # business logic (register, login, refresh, logout, profile, tokens)
├── validation/auth/           # request validation middleware
├── models/
│   ├── users/users.model.js       # User schema, password hashing
│   └── sessions/sessions.model.js # refresh-token sessions
├── middlewares/               # errorHandler, notFound
└── utils/                     # ApiResponse + custom error classes
```

**Design rule:** each layer has one job.

| Layer | Responsibility |
|---|---|
| Route | Maps a URL to validation, middleware and a controller |
| Validation | Checks and cleans the input before it reaches the logic |
| Controller | Reads the request, calls a service, sets cookies, sends the response |
| Service | Business logic. Throws errors, returns data |
| Model | Database schema and data-level rules |
| Error handler | Turns every thrown error into a consistent JSON response |

---

## 4. API endpoints

Base URL: `/api/v1`

| Method | Endpoint | Auth required | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Create an account and log in |
| POST | `/auth/login` | No | Log in |
| POST | `/auth/refresh` | Refresh cookie | Issue new tokens (rotation) |
| POST | `/auth/logout` | Refresh cookie | Revoke the session and clear cookies |
| GET | `/auth/profile` | Access token | Get the logged-in user's profile |
| GET | `/health-check` | No | Server status |

**Request examples**

Register:
```json
{
  "name": { "firstname": "Demo", "lastname": "User" },
  "email": "demo@example.com",
  "password": "Demo_Pass1",
  "phone": "0000000000",
  "role": "customer"
}
```

Login:
```json
{ "email": "demo@example.com", "password": "Demo_Pass1" }
```

**Standard success response**
```json
{ "statusCode": 200, "data": { }, "message": "user login successfully" }
```

**Standard error response**
```json
{ "message": "Invalid email or password", "status": 400, "success": false }
```

---

## 5. How a request flows

### 5.1 Register

```mermaid
flowchart LR
  A[POST /auth/register] --> B[registerValidation]
  B --> C[registerController]
  C --> D[registerService]
  D --> E[(Users: create)]
  E -->|bcrypt hash in pre-save| F[createAccessTokenRefreshToken]
  F --> G[(Sessions: store hashed refresh token)]
  G --> H[201 + cookies set]
  B -. invalid .-> X[errorHandler]
  D -. duplicate email .-> X
```

1. **Validation** checks all fields, email format, 10-digit phone, password format, and that the role is only `customer` or `vendor` (so nobody can register as `admin`).
2. **Service** checks the email is not taken and creates the user. The model hashes the password with bcrypt before saving.
3. The service creates an **access token** and a **refresh token**, sets them as cookies, and stores only the **SHA-256 hash** of the refresh token in the `sessions` collection.

### 5.2 Login

1. Validation checks that email and password are strings and the email format is valid.
2. The service finds the user (selecting the password, which is hidden by default) and compares it with `bcrypt.compare`.
3. A wrong email and a wrong password return the **same message** ("Invalid email or password"), so an attacker cannot tell which emails exist.
4. On success: tokens are created, cookies are set, and a new session is stored.

### 5.3 Refresh-token rotation and reuse detection

```mermaid
flowchart TD
  A[POST /auth/refresh] --> B{Refresh cookie present?}
  B -- no --> X[401]
  B -- yes --> C{JWT valid?}
  C -- no --> X
  C -- yes --> D[Atomically find session by token hash that is not revoked<br/>and mark it revoked]
  D --> E{Session found?}
  E -- no, token reused or unknown --> F[Revoke ALL sessions of that user]
  F --> X
  E -- yes --> G[Issue new access + refresh tokens]
  G --> H[Store new hashed session]
  H --> I[200 + new cookies]
```

- Every refresh **revokes the old token** and issues a new one.
- The "find and revoke" is a single atomic `findOneAndUpdate`, so two simultaneous requests cannot both succeed.
- If a token that was already used is presented again, the system treats it as stolen and **revokes every session of that user**.

### 5.4 Protected route and logout

- `authorization` middleware reads the access token from the cookie (or the `Authorization: Bearer` header), verifies it, and puts `{ userID, role }` on `req.user`. Otherwise it returns 401.
- `authPermission("vendor", "admin")` is a reusable role check that returns 403 if the user's role is not allowed.
- **Logout** marks the session as revoked in the database and clears both cookies. After logout, the old refresh token no longer works.

---

## 6. Key code

### 6.1 Token creation and cookies (`services/auth/auth.service.js`)

```js
const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const createAccessTokenRefreshToken = (res, payload) => {
  const accessToken = createAccessToken(payload);
  const refreshToken = createRefreshToken(payload);
  const hashedRefreshToken = hashToken(refreshToken);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return { accessToken, refreshToken, hashedRefreshToken };
};
```

Why: `httpOnly` stops JavaScript from reading the cookies (protects against XSS), `sameSite: strict` helps against CSRF, and only the **hash** of the refresh token is stored, so a database leak does not expose usable tokens.

### 6.2 Password hashing (`models/users/users.model.js`)

```js
userSchema.pre("save", async function(){
  if(!this.isModified("password")) return
  return this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.comparePassword = async function(userPassword){
  return await bcrypt.compare(userPassword, this.password)
}
```

The `password` field also has `select: false`, so it is never returned by normal queries.

### 6.3 Login service (`services/auth/login.service.js`)

```js
const user = await Users.findOne({ email: email }).select("+password");
if (!user) throw new BadRequest("Invalid email or password");

const isPasswordValid = await user.comparePassword(password);
if (!isPasswordValid) throw new BadRequest("Invalid email or password");

const token = createAccessTokenRefreshToken(res, { userID: user._id, role: user.role });

await Sessions.create({
  userId: user._id,
  refreshToken: token.hashedRefreshToken,
  isRevoked: false,
  userAgent: meta.userAgent,
  ipAddress: meta.ipAddress,
  expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
});
```

### 6.4 Refresh rotation (`services/auth/refreshToken.service.js`)

```js
const session = await Sessions.findOneAndUpdate(
  { refreshToken: tokenHash, isRevoked: false },
  { $set: { isRevoked: true } },
  { new: false },
);

if (!session || session.isRevoked) {
  await Sessions.updateMany({ userId: decode.userID }, { $set: { isRevoked: true } });
  throw new Unauthorized("session reuse detect. please login again");
}
```

### 6.5 JWT middleware and role check

```js
// authorization.js (excerpt)
const token = req.cookies?.accessToken || req.headers.authorization?.split(" ")[1]
if (!token) return next(new Unauthorized("Access Token Missing"))
decode = JWT.verify(token, process.env.ACCESS_TOKEN_SECRET)
req.user = { userID: decode.userID, role: decode.role }

// authPermission.js
const authPermission = (...allowRole) => (req, res, next) => {
  if (!req.user || !allowRole.includes(req.user.role)) {
    return next(new Forbidden("you do not have permission to access this resource"))
  }
  return next()
}
```

### 6.6 Error handling

All custom errors extend `CustomApiError` (`BadRequest` 400, `Unauthorized` 401, `Forbidden` 403, `NotFound` 404). Services simply `throw` them. Express 5 forwards errors from async handlers, and `errorHandler` turns them into a JSON response. Unknown errors become a generic 500, so internal details are not exposed.

### 6.7 Sessions collection (`models/sessions/sessions.model.js`)

| Field | Purpose |
|---|---|
| `userId` | Owner of the session (indexed) |
| `refreshToken` | SHA-256 hash of the token (unique) |
| `isRevoked` | Set to true on logout or refresh |
| `expiresAt` | TTL index: MongoDB deletes expired sessions automatically |
| `userAgent`, `ipAddress` | Device information for each session |

---

## 7. Security measures

| Measure | Where |
|---|---|
| Passwords hashed with bcrypt, never stored in plain text | User model |
| Password hidden from queries (`select: false`) | User model |
| Same error for wrong email and wrong password | Login service |
| Role limited to customer or vendor at registration | Register validation |
| Tokens in httpOnly, sameSite strict cookies (`secure` in production) | Token helper |
| Short-lived access token (15 min) and longer refresh token (7 days) | `.env` expiry + cookie `maxAge` |
| Refresh tokens stored only as SHA-256 hashes | Token helper, Sessions model |
| Rotation and reuse detection (atomic) | Refresh service |
| Server-side logout (session revoked) | Logout service |
| Input type checks (blocks object-injection such as `{"$gt": ""}`) | Login validation |
| Secure headers, CORS, rate limiting | `app.js` (helmet, cors, express-rate-limit) |
| Secrets in `.env`, which is git-ignored | `.gitignore` |

---

## 8. Testing performed

Manual testing against the running server (Postman and command-line requests, 9 December 2026):

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Register a customer | 201 | Pass |
| 2 | Register with `role: "admin"` | Rejected | Pass (400) |
| 3 | Register with an existing email | Rejected | Pass (400) |
| 4 | Login with a wrong password | Error, generic message | Pass |
| 5 | Login with an object as password (injection attempt) | Rejected | Pass (400) |
| 6 | Login with correct credentials | 200 and cookies | Pass |
| 7 | Get profile with cookie | 200 | Pass |
| 8 | Get profile with no token | 401 | Pass |
| 9 | Get profile with a garbage token | 401 | Pass |
| 10 | Refresh with a valid cookie | 200, new tokens | Pass |
| 11 | Replay the old refresh cookie | 401, session reuse detected | Pass |
| 12 | Use the new cookie after a reuse | 401, all sessions revoked | Pass |
| 13 | Logout | 200, cookies cleared | Pass |
| 14 | Refresh after logout | 401 | Pass |
| 15 | Unknown route | 404 | Pass |

No automated test suite exists yet.

---

## 9. Known limitations and planned improvements

| Item | Plan |
|---|---|
| `rateLimit()` uses default options, which are too strict for development | Set explicit limits, and stricter limits on login, register and refresh |
| Login failure and duplicate email return 400 | Use 401 for login failure and 409 for duplicate email |
| Refresh token is also returned in the JSON body | Return it only through the httpOnly cookie |
| `authorization.js` and `authPermission.js` live in `services/` | Move to `middlewares/` |
| Forgot / reset password is only a placeholder | Implement with an email token |
| Email verification not implemented | `isEmailVerified` field exists, flow is pending |
| No automated tests | Add Jest + Supertest |
| `/error-test` debug route and some unused imports remain | Remove |
| `express.urlencoded()` has no `extended` option | Set `{ extended: true }` |

---

## 10. Next modules

1. Vendor onboarding (store profile, admin approval)
2. Category management (tree structure)
3. Product management (vendor ownership checks, search, pagination, image upload)
4. Cart, orders (with transactions), payments, reviews
