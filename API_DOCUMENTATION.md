# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /api/auth/register`

**Description:** Register a new user with email and password.

**Request Body:**
```json
{
  "email": "company@example.com",
  "password": "Password123!",
  "full_name": "John Doe",
  "gender": "m",
  "mobile_no": "+919876543210",
  "signup_type": "e"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully. Please verify mobile OTP and email.",
  "data": {
    "user_id": 1,
    "email_verification_link": "https://..."
  }
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `409 Conflict` - Email or mobile number already exists

---

### 2. Login

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "company@example.com",
  "password": "Password123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "company@example.com",
      "full_name": "John Doe",
      "is_mobile_verified": true,
      "is_email_verified": true
    }
  }
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Invalid credentials

---

### 3. Verify Email

**Endpoint:** `GET /api/auth/verify-email`

**Description:** Verify user email address.

**Query Parameters:**
- `email` (required) - User email address
- `token` (optional) - Verification token

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

**Error Responses:**
- `400 Bad Request` - Missing email
- `404 Not Found` - User not found

---

### 4. Verify Mobile

**Endpoint:** `POST /api/auth/verify-mobile`

**Description:** Verify mobile number with OTP.

**Request Body:**
```json
{
  "user_id": 1,
  "otp": "123456"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Mobile number verified successfully"
}
```

**Error Responses:**
- `400 Bad Request` - Missing user_id or OTP

---

## Company Profile Endpoints

### 5. Register Company

**Endpoint:** `POST /api/company/register`

**Description:** Create a new company profile. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "company_name": "Acme Corporation",
  "address": "123 Business Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "country": "India",
  "postal_code": "400001",
  "website": "https://acme.com",
  "industry": "Technology",
  "founded_date": "2020-01-15",
  "description": "A leading technology company",
  "social_links": {
    "linkedin": "https://linkedin.com/company/acme",
    "twitter": "https://twitter.com/acme"
  }
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Company profile created successfully",
  "data": {
    "id": 1,
    "owner_id": 1,
    "company_name": "Acme Corporation",
    "address": "123 Business Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "postal_code": "400001",
    "website": "https://acme.com",
    "logo_url": null,
    "banner_url": null,
    "industry": "Technology",
    "founded_date": "2020-01-15",
    "description": "A leading technology company",
    "social_links": {
      "linkedin": "https://linkedin.com/company/acme",
      "twitter": "https://twitter.com/acme"
    },
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid token
- `409 Conflict` - Company profile already exists

---

### 6. Get Company Profile

**Endpoint:** `GET /api/company/profile`

**Description:** Retrieve the authenticated user's company profile. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "owner_id": 1,
    "company_name": "Acme Corporation",
    "address": "123 Business Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "postal_code": "400001",
    "website": "https://acme.com",
    "logo_url": "https://res.cloudinary.com/.../logo.jpg",
    "banner_url": "https://res.cloudinary.com/.../banner.jpg",
    "industry": "Technology",
    "founded_date": "2020-01-15",
    "description": "A leading technology company",
    "social_links": {
      "linkedin": "https://linkedin.com/company/acme",
      "twitter": "https://twitter.com/acme"
    },
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `401 Unauthorized` - Missing or invalid token
- `404 Not Found` - Company profile not found

---

### 7. Update Company Profile

**Endpoint:** `PUT /api/company/profile`

**Description:** Update company profile details. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:** (All fields optional except those being updated)
```json
{
  "company_name": "Acme Corporation Updated",
  "address": "456 New Street",
  "city": "Delhi",
  "state": "Delhi",
  "country": "India",
  "postal_code": "110001",
  "website": "https://acme-new.com",
  "industry": "Software",
  "description": "Updated description"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Company profile updated successfully",
  "data": {
    "id": 1,
    "owner_id": 1,
    "company_name": "Acme Corporation Updated",
    ...
  }
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid token
- `404 Not Found` - Company profile not found

---

### 8. Upload Logo

**Endpoint:** `POST /api/company/upload-logo`

**Description:** Upload company logo image. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body:**
- `logo` (file) - Image file (max 5MB)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Logo uploaded successfully",
  "data": {
    "logo_url": "https://res.cloudinary.com/.../logo.jpg"
  }
}
```

**Error Responses:**
- `400 Bad Request` - No file uploaded or invalid file type
- `401 Unauthorized` - Missing or invalid token

---

### 9. Upload Banner

**Endpoint:** `POST /api/company/upload-banner`

**Description:** Upload company banner image. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Request Body:**
- `banner` (file) - Image file (max 5MB)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Banner uploaded successfully",
  "data": {
    "banner_url": "https://res.cloudinary.com/.../banner.jpg"
  }
}
```

**Error Responses:**
- `400 Bad Request` - No file uploaded or invalid file type
- `401 Unauthorized` - Missing or invalid token

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message description"
}
```

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required or invalid token
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource already exists
- `500 Internal Server Error` - Server error

## Rate Limiting

Currently, no rate limiting is implemented. Consider adding rate limiting for production use.

## Notes

- JWT tokens expire after 90 days
- Password must be at least 8 characters with uppercase, lowercase, number, and special character
- Image uploads are limited to 5MB
- All timestamps are in ISO 8601 format (UTC)

