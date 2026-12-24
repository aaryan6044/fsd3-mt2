# CampusCare – Campus Facility Complaint Management System

## Project Overview

CampusCare is a full-stack web application designed to help students submit and manage complaints related to campus facilities.

Students can register complaints, view submitted complaints, search and filter complaints, and track their status.

## Live Deployment

- **Frontend:** https://fsd3-mt2-1-u9f1.onrender.com
- **Backend API:** https://campuscare-backend-k24s.onrender.com

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Fetch API

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

## Main Features

1. Dashboard displaying complaint statistics.
2. Submit new student complaints.
3. View all submitted complaints.
4. Search complaints using roll number.
5. Filter complaints by category.
6. Filter complaints by status.
7. View complete complaint details.
8. Update complaint status.
9. Delete complaints.
10. MongoDB database integration.

## Complaint Categories

- Classroom
- Laboratory
- Library
- Washroom
- Electricity
- Internet
- Other

## Complaint Status

- Pending
- In Progress
- Resolved

## Project Structure

```text
fsd3-mt2/
├── frontend/
├── backend/
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd fsd3-mt2
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/complaints | Create complaint |
| GET | /api/complaints | Get all complaints |
| GET | /api/complaints/:id | Get complaint details |
| PUT | /api/complaints/:id | Update complaint |
| DELETE | /api/complaints/:id | Delete complaint |
| GET | /api/dashboard | Dashboard statistics |

## Database

- Database: CampusComplaintDB
- Collection: complaints
- ODM: Mongoose

## Developer

**Name:** Aaryan Vashishta

**Roll Number:** 2500320100012

**Project:** Full Stack Development – MT2 Practical Examination