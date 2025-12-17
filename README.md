#  Digital Faculty Clearance Tracking System  
### Express.js Backend API

A RESTful backend system designed to manage and track **faculty clearance records** efficiently using **Express.js**, **MVC architecture**, and **MongoDB**.

---

##  Features

- Create, read, update, and delete faculty clearances
- Organized MVC architecture
- MongoDB database integration
- Input validation and centralized error handling
- Clean and consistent JSON API responses
- Built with scalability and maintainability in mind

---

## 🛠 Tech Stack

| Technology | Description |
|---------|------------|
| **Express.js** | Backend web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | MongoDB object modeling |
| **dotenv** | Environment configuration |
| **nodemon** | Auto-restart during development |

---

## 📁 Project Structure
```
├── config/
│ └── database.js # MongoDB connection
├── controllers/
│ └── clearanceController.js # Clearance business logic
├── models/
│ └── Clearance.js # Clearance schema
├── routes/
│ └── clearanceRoutes.js # API routes
├── helpers/
│ └── responseHelper.js # Standard API responses
├── server.js # Application entry point
└── .env # Environment variables
```


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/gilesAcomelang/digital-faculty-clearance.git
cd digital-faculty-clearance


2️⃣ Install Dependencies
npm install

3️⃣ Configure Environment Variables
Create a .env file in the root directory:

PORT=3000
MONGODB_URI=mongodb+srv://gilesacomelang_db_user:jCNOxVRFlYechKHl@cluster0.qv5svok.mongodb.net/

Run MongoDB

Make sure MongoDB is running locally or using MongoDB Atlas.
5️⃣ Start the Server
npm start


For development mode:

npm run dev

🔗 API Endpoints
📌 Get All Clearances

GET /api/clearances

Returns all faculty clearance records.

📌 Create New Clearance

POST /api/clearances

{
  "facultyId": "FAC-00001",
  "facultyName": "MAMA COCO",
  "department": "Information Technology",
  "office": "Registrar"
}

📌 Update Clearance

PUT /api/clearances/:id

{
  "office": "Accounting",
  "department": "Computer Science"
}

📌 Delete Clearance

DELETE /api/clearances/:id

Deletes a clearance using its unique ID.
```

## 📘 Important Backend Concepts (Explanation)

This section explains the core backend concepts used in the **Digital Faculty Clearance Tracking System**.

---

## 📦 req.body

`req.body` contains data sent by the client in the **request body**.  
It is commonly used with **POST** and **PUT** requests.

### Example (Create Clearance)
```js
const { facultyId, facultyName, department, office } = req.body;
Sample Request Body
json
Copy code
{
  "facultyId": "FAC-101123",
  "facultyName": "Johnny sins",
  "department": "Information Technology",
  "office": "Registrar"
}
👉 Used when creating or updating clearance data.

🔗 req.params
req.params contains URL parameters.
These are values embedded directly in the route path.

Example Route
js
Copy code
PUT /api/clearances/:id
Controller Usage
js
Copy code
const { id } = req.params;
👉 Used when updating or deleting a specific clearance by ID.

🔍 req.query
req.query contains query string parameters appended to the URL.

Example URL
bash
Copy code
GET /api/clearances?id=694048e7bb497d22c4786f19
Controller Usage
js
Copy code
const { id } = req.query;
👉 Commonly used for filtering, searching, or optional data.

🌐 HTTP Request Methods (CRUD)
GET
Used to retrieve data from the server.

http
Copy code
GET /api/clearances
POST
Used to create new data.

http
Copy code
POST /api/clearances
Uses req.body to receive data.

PUT
Used to update existing data.

http
Copy code
PUT /api/clearances/:id
Uses both:

req.params → to identify the clearance

req.body → to update fields

DELETE
Used to remove data.

http
Copy code
DELETE /api/clearances/:id
Uses req.params to identify the clearance to delete.

⚙️ async and await
async and await are used to handle asynchronous operations, such as database access.

Why Async/Await?
MongoDB operations take time

Prevents blocking the server

Makes code cleaner and easier to read

Example
js
Copy code
export const getAllClearances = async (req, res) => {
  const clearances = await Clearance.find();
  res.json(clearances);
};
👉 await pauses execution until the database responds.

🧪 try...catch Block
Used for error handling in asynchronous functions.

Example
js
Copy code
try {
  const clearance = await Clearance.findById(id);
} catch (error) {
  res.status(500).json({ message: error.message });
}
👉 Prevents server crashes and returns proper error messages.

🔄 MVC Architecture Explained
Model
Defines the structure of the data.

js
Copy code
const ClearanceSchema = new mongoose.Schema({
  facultyId: String,
  facultyName: String,
  department: String,
  office: String
});
Controller
Contains business logic.

js
Copy code
export const createClearance = async (req, res) => {
  const clearance = await Clearance.create(req.body);
  res.json(clearance);
};
Routes
Maps URLs to controller functions.

js
Copy code
router.post('/clearances', createClearance);
📤 JSON Response Structure
All API responses follow a consistent format.

Success
json
Copy code
{
  "success": true,
  "message": "Clearance created successfully",
  "data": {}
}
Error
json
Copy code
{
  "success": false,
  "message": "Clearance not found"
}
🧠 Summary
Concept	Purpose
req.body	Receive data from client
req.params	Access route parameters
req.query	Read URL query strings
HTTP Methods	Perform CRUD operations
async/await	Handle database operations
try...catch	Error handling
MVC	Organized project structure
```


