To-Do Management System API
To-Do Management System backend built with Node.js, Express, MongoDB, and JWT authentication. 

This project allows users to register, login, and manage their personal to-do items with CRUD functionality.

---

## Tech Stack

- Node.js & Express.js  
- MongoDB & Mongoose  
- JWT for authentication  
- express-validator for input validation  
- dotenv for environment variables  

---

## Features

- User Registration & Login (JWT-based authentication) 
POST /api/auth/register
POST /api/auth/login 

- CRUD operations for Todos:  
  - Create Todo (`POST /api/todos`)  
  - Get Todos(`GET /api/todos`)  
  - Update Todo (`PUT /api/todos/:id`)  
  - Delete Todo (`DELETE /api/todos/:id`)  
- Validation middleware for input checking  
- Proper error handling  
 

---

## Instruction
git clone repo-url
cd todo-List
npm install
npm run dev

Register User
 POST http://localhost:3000/api/auth/register
{
  "name": " Muhammad",
  "email": "Muhammad@example.com",
  "password": "123456"
}
 
 User Login

  POST http://localhost:3000/api/auth/login

  {
  
  "email": "Muhammad@example.com",
  "password": "123456"
}

Create Todo-List
POST http://localhost:3000/api/todos/
Add Bearer token that will get when you login

{
  "title": "Finish Backend Task",
  "description": "Complete the To-Do API with JWT authentication",
  "date": "2025-08-20",
  "completed": false
}

TO Get Todos
POST http://localhost:3000/api/todos/
Add Bearer token that will get when you login

TO Update Todos
POST http://localhost:3000/api/todos/(id of they todo)
Add Bearer token that will get when you login
{
  "title": "Backend Task",
  "description": "Complete backend project with advanced features",
  "date": "2025-08-25",
  "completed": true
}

TO Delete Todos
POST http://localhost:3000/api/todos/(id of they todo)
Add Bearer token that will get when you login





