# sed-lab6-2fa

A simple **Two-Factor Authentication (2FA)** demo built with **Node.js** and **Express**.  
This project shows how to generate, send, and verify one-time codes for user login security.

Features
- Generate random 6-digit 2FA codes
- Store codes with expiry logic (default: 2 minutes)
- Verify codes against user records
- Clear codes after successful verification
- Simulated email delivery (codes logged to console)

Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/sed-lab6-2fa.git
   cd sed-lab6-2fa

2. Install dependencies:

   npm install

3. Write js code(s) for 2FA

4. Start the server:
   node src/server.js

Testing the API

> curl -X POST http://localhost:3000/api/2fa/send/1

> Verify the code:

  curl -X POST http://localhost:3000/api/2fa/verify/1 \
  -H "Content-Type: application/json" \
  -d '{"code":"123456 //code generated"}'

Expected response within set time:

{ "success": true, "message": "2FA verified" }



