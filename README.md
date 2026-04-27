# Task Manager

A full-stack Task Manager application built with a **Django REST Framework (DRF)** backend and a **React + Vite** frontend. This application allows users to register, log in, and manage their own specific tasks in an aesthetically pleasing and responsive user interface.

## Features

- **User Authentication:** Token-based authentication using Django REST Framework (Login, Logout, and Registration).
- **Private Task Boards:** Each user has their own private workspace; tasks are scoped to the currently authenticated user.
- **Full CRUD functionality:** Create, read, update, and delete tasks.
- **Task Statuses:** Track tasks as "Pending", "In Progress", or "Completed".
- **Modern UI:** Built with React, Vite, and styled with a sleek, glassmorphism-inspired CSS design.

---

## Prerequisites

Before you begin, ensure you have the following installed on your machine:
- [Python 3.8+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/en/download/) (and `npm` or `yarn`)

---

## Setup Instructions

### 1. Backend Setup (Django)

The backend is built with Django and Django REST Framework.

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install the dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
   *(If `requirements.txt` is missing, you can install the required packages manually: `pip install django djangorestframework django-cors-headers`)*

5. **Run database migrations:**
   ```bash
   python manage.py migrate
   ```

6. **Start the development server:**
   ```bash
   python manage.py runserver
   ```
   The backend API will be available at `http://127.0.0.1:8000/`.

---

### 2. Frontend Setup (React/Vite)

The frontend is a Single Page Application (SPA) built with React and Vite.

1. **Open a new terminal and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will be accessible at the URL provided in your terminal (typically `http://localhost:5173/`).

---

## Usage

1. Start both the backend and frontend development servers.
2. Open the frontend URL in your browser.
3. You will be greeted by the Authentication screen.
4. Click **"Register"** to create a new account, or **"Login"** if you already have one.
5. Once authenticated, you can add, edit, change statuses, and delete your tasks.
6. Use the **Logout** button in the top right corner to securely end your session.

## Technologies Used

- **Frontend:** React, Vite, Axios, Lucide React (Icons), CSS3.
- **Backend:** Python, Django, Django REST Framework, SQLite3 (Database).
- **Authentication:** DRF TokenAuthentication.
