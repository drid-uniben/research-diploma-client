Here is the complete authentication user flow for your project:

---

### 1. User Registration

     Endpoint:* /api/auth/register/
     Method:* POST
     Authentication:* Not required.
     Request Body:*

`json
      {
          "first_name": "John",
          "last_name": "Doe",
          "email": "john.doe@example.com",
          "password": "your_strong_password"
      }
      `
Success Response (201 CREATED):_ An OTP is sent to the user's email.
`json
      {
          "detail": "Registration successful. Please verify your email with the OTP."
      }
      `
Error Response (400 BAD REQUEST):_

`json
      {
          "email": ["A user with this email already exists."]
      }
      `

---

### 2. OTP Verification

     Endpoint:* /api/auth/verify-otp/
     Method:* POST
     Authentication:* Not required.
     Request Body:*

`json
      {
          "email": "john.doe@example.com",
          "otp_code": "123456"
      }
      `
Success Response (200 OK):\* The user's account is activated and they are logged in.

`json
      {
          "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
          "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  
      }
      `
Error Response (400 BAD REQUEST):\*
`json
      {
          "non_field_errors": ["Invalid OTP code."]
      }
      `

---

### 3. Resend OTP

- Endpoint: /api/auth/resend-otp/
- Endpoint: /api/auth/login/
  `json
  {
      "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",  
      "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",   
      "user": {
          "id": 1,
          "first_name": "John",
          "last_name": "Doe",
          "email": "john.doe@example.com",
          "is_verified": true,
          "username": "john_doe",
          "role": "student",
          "cohort": null
      }
  }
  `
  Error Response (401 UNAUTHORIZED):\*
  `json
  {
      "detail": "Unable to log in with provided credentials."
  }
  `

---

5. Admin Login
   `json
 {
     "email": "admin@example.com",
     "password": "admin_password"
 }
 `
   Success Response (200 OK):\*

`json
      {
          "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
          "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
          "user": {
              "email": "admin@example.com",
              "role": "admin",
              "first_name": "Admin",
              "last_name": "User"
          }
      }
      `
Error Responses:\*
_ 403 (Not an admin): {"detail": "Access denied. Not an admin."}
_ 401 (Wrong credentials): {"detail": "Invalid credentials"}

---

### 6. Password Reset

Step 1: Request Reset

- Endpoint: /api/auth/password/reset/
- Endpoint: /api/auth/password/reset/confirm/  
  `json
  {
      "uid": "...",
      "token": "...",
      "new_password1": "new_strong_password",
      "new_password2": "new_strong_password"
  }
  `
  Success Response (200 OK):\* {"detail": "Password has been reset with the new password."}

---

Here is the complete authentication user flow for your project:

---

### 1. User Registration

This is the first step for a new user.

- Endpoint: /api/auth/register/
  `json
    {
        "first_name": "John",
        "last_name": "Doe",
        "email": "john.doe@example.com",  
        "password": "your_strong_password"
    }
    `

- Success Response (201 CREATED):
- Error Responses (400 BAD REQUEST):  
   If passwords don't match or are invalid (this is handled by dj-rest-auth's default behavior):
  `json
 {
     "password": [
         "Password confirmation does not match."
     ]
 }
 `

---

### 2. OTP Verification

After registration, the user uses the OTP from their email to verify their account and log in for
the first time.

     Endpoint:* /api/auth/verify-otp/
     Method:* POST
     Authentication:* Not required.
     Request Body:*

`json
      {
          "email": "john.doe@example.com",
          "otp_code": "123456"
      }
      `

     Success Response (200 OK):*


      The user's account is activated (is_active is set to True), and they are logged in. The

response includes JWT tokens.

`json
      {
          "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
          "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  
      }
      `

     Error Responses (400 BAD REQUEST):*

      If the OTP is invalid:

`json
      {
          "non_field_errors": [
              "Invalid OTP code."
          ]
      }
      `
If the OTP has expired:
`json
      {
          "non_field_errors": [
              "OTP has expired. Please request a new one."
          ]
      }
      `

---

3. Resend OTP

- Endpoint: /api/auth/resend-otp/
  `json
 {
     "detail": "A new OTP has been sent."
 }
 `

  Error Responses:\*

  If the user is already verified (400 BAD REQUEST):

`json
      {
          "detail": "User is already verified."
      }
      `
If the user is not found (404 NOT FOUND):
`json
      {
          "error": "User not found."
      }
      `

---

### 4. Standard User Login

For existing, active users.

- Endpoint: /api/auth/login/
  `json
    {
        "email": "john.doe@example.com",
        "password": "your_strong_password"
    }
    `

  Success Response (200 OK):\*

      The user is logged in. The response includes JWT tokens and user data.

`json
      {
          "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",  
          "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",   
          "user": {
              "id": 1,
              "first_name": "John",
              "last_name": "Doe",
              "email": "john.doe@example.com",
              "is_verified": true,
              "username": "john_doe",
              "role": "student",
              "cohort": null
          }
      }
      `

     Error Response (401 UNAUTHORIZED):*

      If credentials are wrong or the user is not active:
      `json
      {
          "detail": "Unable to log in with provided credentials."
      }
      `

---

5. Admin Login
   `json
    {
        "email": "admin@example.com",
        "password": "admin_password" 
    }
    `

   Success Response (200 OK):\*

`json
      {
          "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
          "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", 
          "user": {
              "email": "admin@example.com",
              "role": "admin",
              "first_name": "Admin",
              "last_name": "User"
          }
      }
      `

     Error Responses:*

      If the user is not an admin (403 FORBIDDEN):

`json
      {
          "detail": "Access denied. Not an admin."
      }
      `
If credentials are wrong (401 UNAUTHORIZED):
`json
      {
          "detail": "Invalid credentials"
      }
      `

---

6. Password Reset

- Endpoint: /api/auth/password/reset/
  dj-rest-auth will send an email containing a password reset link to the user. The link will
  point to your frontend, as configured in settings.py.

      `json
      {
          "detail": "Password reset e-mail has been sent."
      }
      `

Step 2: Confirm Password Reset

The user clicks the link in their email, which takes them to your frontend password reset page.
Your frontend will then make a request to the confirmation endpoint, including the uid and token
from the URL.

- Endpoint: /api/auth/password/reset/confirm/  
  `json
    {
        "uid": "...",
        "token": "...",
        "new_password1": "new_strong_password",
        "new_password2": "new_strong_password"
    }
    `

  Success Response (200 OK):\*

      `json
      {
          "detail": "Password has been reset with the new password."
      }
      `

---

7.  Google Social Login
    You need to send an access_token obtained from Google on the frontend after the user completes
    the Google login flow there.

        `json
        {
            "access_token": "google_access_token_from_frontend"
        }
        `

    Success Response (200 OK):\*

        The user is logged in or registered, and the response contains a JWT token for your

    application, which you can use to authenticate subsequent requests.

        `json
        {
            "key": "your_application_jwt_token"
        }
        `

    Error Response (400 BAD REQUEST):\*

        If the access_token is invalid or expired.
        `json
        {
            "error": "Invalid token or authentication failed"
        }
        `

---

### 8. Accessing Protected Routes

Once a user is logged in (either through the standard login, OTP verification, or social login),
you must include the access token in the Authorization header for all subsequent requests to  
 protected endpoints.

     Header Format:* Authorization: Bearer <your_access_token>

For example, to get the user's own information:

- Endpoint: /api/users/me/ (Assuming you have a /me endpoint, which is a common pattern but not  
   explicitly in your code. A standard GET to /api/users/{user_id}/ would also work).
  This complete guide should provide a clear path for integrating your frontend with the
  authentication API. Let me know if you have any more questions.
