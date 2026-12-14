# Online Complaint Management System (MERN)

 **This is website link Click here:**https://complaintme.netlify.app/
College students complaint daalte hain, admin status badalta hai aur jawab deta hai.

**Tech:** React, Node.js, Express, MongoDB, JWT

## Chalane ke steps
Pehle Node.js (22 LTS ya naya) aur MongoDB Community Server install karein (ya MongoDB Atlas ka free database).

1. `cd server` phir `npm install`
2. `.env.example` ki copy `.env` naam se banayein; `JWT_SECRET` aur `ADMIN_PASSWORD` bharein
3. `npm run make-admin` phir `npm run dev`
4. Naye terminal mein: `cd client`, `npm install`, `npm run dev`
5. Browser mein http://localhost:5173

Student "Naya account banayein" se signup kare. Admin `.env` wale email aur password se login kare.

## Code kis order mein padhein
| File | Kaam |
|---|---|
| server/models.js | Database mein kya save hota hai |
| server/app.js | Saari APIs aur login check |
| server/server.js | Database jodkar server start |
| client/src/api.js | Frontend se backend call |
| client/src/main.jsx | App ka start, login/logout |
| client/src/Login.jsx | Login aur signup form |
| client/src/Dashboard.jsx | Complaints ki list aur forms |
