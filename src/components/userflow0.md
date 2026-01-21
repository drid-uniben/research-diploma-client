# Authentication API User Flow

This document provides a complete guide for frontend developers on how to integrate with this project's authentication API.

## 1. New User Registration

This is the starting point for any new user. The goal is to create an account, which will then require email verification.

- **Endpoint:** `/api/auth/register/`
- **Method:** `POST`
- **Authentication:** Not required.

#### Request Body:

```json
{
  "first_name": "Aisha",
  "last_name": "Okoro",
  "email": "aisha.okoro@example.com",
  "password": "a_very_strong_password"
}
```

---

### Responses & Frontend Handling

#### Happy Path (Success)

- **Response (201 CREATED):**
  ```json
  {
    "detail": "Registration successful. Please verify your email with the OTP."
  }
  ```
- **Frontend Handling:**
  - An OTP has been sent to the user's email.
  - Redirect the user to the OTP verification page.
  - It's good practice to pass the user's email to the verification page so you can pre-fill the email field for them.

#### Edge Cases (Errors)

- **Response (400 BAD REQUEST - Email already exists):**
  ```json
  {
    "email": ["A user with this email already exists."]
  }
  ```
- **Frontend Handling:**

  - Display a message like "An account with this email already exists."
  - Provide a link to the "Login" page or the "Forgot Password" page.

- **Response (400 BAD REQUEST - Invalid Password):**
  ```json
  {
    "password": ["Password confirmation does not match."]
  }
  ```
- **Frontend Handling:**
  - Display the specific password error message to the user next to the password fields.

---

## 2. OTP Verification

The user provides the OTP they received via email to activate their account.

- **Endpoint:** `/api/auth/verify-otp/`
- **Method:** `POST`
- **Authentication:** Not required.

#### Request Body:

```json
{
  "email": "aisha.okoro@example.com",
  "otp_code": "123456"
}
```

---

### Responses & Frontend Handling

#### Happy Path (Success)

- **Response (200 OK):**
  ```json
  {
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
- **Frontend Handling:**
  - The user's account is now active.
  - **Crucially, you must save the `access` and `refresh` tokens.** Store them securely (e.g., in `localStorage` or a secure cookie).
  - Redirect the user to their dashboard or the main application page, now as a logged-in user.
  - Use the `access` token in the `Authorization` header for all future API requests to protected endpoints.

#### Edge Cases (Errors)

- **Response (400 BAD REQUEST - Invalid OTP):**
  ```json
  {
    "non_field_errors": ["Invalid OTP code."]
  }
  ```
- **Frontend Handling:**

  - Display an "Invalid OTP" error message.
  - Allow the user to try entering the code again.
  - After 1-2 failed attempts, prominently display the "Resend OTP" option.

- **Response (400 BAD REQUEST - Expired OTP):**
  ```json
  {
    "non_field_errors": ["OTP has expired. Please request a new one."]
  }
  ```
- **Frontend Handling:**
  - Display a message "Your OTP has expired."
  - Automatically trigger the "Resend OTP" flow or prompt the user to click a "Resend OTP" button.

---

## 3. Resend OTP

If the user's OTP expires or they never received it.

- **Endpoint:** `/api/auth/resend-otp/`
- **Method:** `POST`
- **Authentication:** Not required.

#### Request Body:

```json
{
  "email": "aisha.okoro@example.com"
}
```

---

### Responses & Frontend Handling

#### Happy Path (Success)

- **Response (200 OK):**
  ```json
  {
    "detail": "A new OTP has been sent."
  }
  ```
- **Frontend Handling:**
  - Display a confirmation message like "A new code has been sent to your email."
  - You might want to add a cooldown (e.g., 60 seconds) to the "Resend OTP" button to prevent spamming.

#### Edge Cases (Errors)

- **Response (400 BAD REQUEST - User already verified):**
  ```json
  {
    "detail": "User is already verified."
  }
  ```
- **Frontend Handling:**

  - This can happen if the user opens the verification page in two tabs and completes it in one.
  - Redirect the user to the login page with a message like "Your account is already verified. Please log in."

- **Response (404 NOT FOUND - User not found):**
  ```json
  {
    "error": "User not found."
  }
  ```
- **Frontend Handling:**
  - Display a generic error like "Something went wrong. Please try registering again." and link to the registration page.

---

## 4. Standard User Login

For existing, verified users.

- **Endpoint:** `/api/auth/login/`
- **Method:** `POST`
- **Authentication:** Not required.

#### Request Body:

```json
{
  "email": "aisha.okoro@example.com",
  "password": "a_very_strong_password"
}
```

---

### Responses & Frontend Handling

#### Happy Path (Success)

- **Response (200 OK):**
  ```json
  {
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "first_name": "Aisha",
      "last_name": "Okoro",
      "email": "aisha.okoro@example.com",
      "is_verified": true,
      "username": "aisha_okoro",
      "role": "student",
      "cohort": null
    }
  }
  ```
- **Frontend Handling:**
  - Same as OTP verification success: save the tokens, redirect to the dashboard, and use the access token for future requests.

#### Edge Cases (Errors)

- **Response (401 UNAUTHORIZED - Wrong credentials or inactive user):**
  ```json
  {
    "detail": "Unable to log in with provided credentials."
  }
  ```
- **Frontend Handling:**
  - Display a generic "Invalid email or password" error.
  - If the user is inactive (hasn't verified their OTP), the same error is shown. You can guide the user by adding a "Haven't verified your email?" link that takes them to the OTP verification page.

---

## 5. Password Reset

A two-step flow for users who have forgotten their password.

### Step 5.1: Request Password Reset

- **Endpoint:** `/api/auth/password/reset/`
- **Method:** `POST`
- **Authentication:** Not required.

#### Request Body:

```json
{
  "email": "aisha.okoro@example.com"
}
```

- **Response (200 OK):**
  ```json
  {
    "detail": "Password reset e-mail has been sent."
  }
  ```
- **Frontend Handling:**
  - Show a confirmation message. The backend sends an email with a link to your frontend. This link will contain a `uid` and `token`.

### Step 5.2: Confirm Password Reset

- **Endpoint:** `/api/auth/password/reset/confirm/`
- **Method:** `POST`
- **Authentication:** Not required.

#### Request Body:

Your frontend will get the `uid` and `token` from the URL query parameters and send them in the request body.

```json
{
  "uid": "...",
  "token": "...",
  "new_password1": "a_new_secure_password",
  "new_password2": "a_new_secure_password"
}
```

- **Response (200 OK):**
  ```json
  {
    "detail": "Password has been reset with the new password."
  }
  ```
- **Frontend Handling:**
  - Show a success message and redirect the user to the login page.

---

## 6. Accessing Protected Routes & Token Refresh

### Accessing Protected Routes

For any endpoint that requires authentication, you must include the `access` token in the `Authorization` header.

- **Header Format:** `Authorization: Bearer <your_access_token>`

### Handling Token Expiration (401 UNAUTHORIZED)

The `access` token has a short lifetime. When it expires, the API will respond with a `401 Unauthorized` error.

- **Response (401 UNAUTHORIZED):**
  ```json
  {
    "detail": "Given token not valid for any token type",
    "code": "token_not_valid"
  }
  ```
- **Frontend Handling (Automatic Refresh):**
  - This should be handled automatically by your API client (e.g., Axios interceptor).
  - When you receive a `401` with the `token_not_valid` code, you must make a request to the token refresh endpoint.

### Token Refresh Endpoint

- **Endpoint:** `/api/auth/token/refresh/`
- **Method:** `POST`
- **Request Body:**
  ```json
  {
    "refresh": "the_refresh_token_you_saved_earlier"
  }
  ```
- **Success Response (200 OK):**
  ```json
  {
    "access": "a_new_access_token"
  }
  ```
- **Frontend Handling:**
  1.  Update your saved `access` token with the new one.
  2.  **Retry the original API request** that failed with the new access token.
  3.  If the refresh request also fails (e.g., the refresh token has also expired), you must log the user out and redirect them to the login page.

---
