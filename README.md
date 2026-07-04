# RentHub - Premium Equipment Rental Marketplace

RentHub is a modern, premium web application designed to facilitate peer-to-peer and business-to-consumer equipment rentals. Built with React, Vite, Tailwind CSS, Express, and MongoDB, it provides a seamless experience for renting gear.

## Features
- **Browse & Filter Gear**: Search and discover high-quality equipment with categories, locations, and price filters.
- **Role-Based Flow**: Built-in support for Customers (renters) and Owners (gear providers).
- **Secure Authentication**: Protected endpoints with JWT and support for Google Single Sign-On.
- **Dashboards**: Separate, tailored dashboards to manage active rentals, wishlists, equipment inventory, and reviews.

---

## Setup & Installation

Follow these steps to run the project locally:

### 1. Clone the Repository
```bash
git clone https://github.com/khushaldhakate/renthub.git
cd renthub
```

### 2. Install Dependencies
Install all backend and frontend dependencies:
```bash
npm install
```

### 3. Configure Environment Variables
Copy the template environment file to `.env`:
```bash
cp .env.example .env
```
Open `.env` and configure the required keys:
- `PORT`: Backend server port (e.g., `5000`)
- `NODE_ENV`: Application environment (`development` or `production`)
- `MONGO_URI`: MongoDB connection string (`mongodb://127.0.0.1:27017/renthub` for local development)
- `JWT_SECRET`: A secure random secret string for JWT authentication
- `VITE_GOOGLE_CLIENT_ID`: Your Google OAuth Client ID for sign-in integration

### 4. Run the Project

#### Run the Backend Server
Start the Express server using nodemon:
```bash
npm run server
```

#### Run the Frontend Dev Server
In a separate terminal, start the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to the local address (typically `http://localhost:5173`).
