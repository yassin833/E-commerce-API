# E-commerce API

## Description

E-commerce API is a RESTful backend application built with Node.js, Express, MongoDB, and Mongoose. It provides the core functionality required for an e-commerce system, allowing clients to manage product categories, products, shopping carts, and customer orders through a set of organized API endpoints.

The project demonstrates backend development concepts such as routing, request validation, database modeling, CRUD operations, error handling, middleware, and REST API design.

## Tech Stack

* **Node.js** – JavaScript runtime environment
* **Express.js** – Web application framework
* **MongoDB** – NoSQL database
* **Mongoose** – MongoDB object modeling library

## Key Features

* RESTful API architecture
* Category management
* Product management
* Shopping cart management
* Order management
* CRUD operations for all resources
* MongoDB data persistence using Mongoose
* Request validation and centralized error handling
* Database seed script for inserting sample data
* Postman collection for API testing and documentation

## API Modules

### Categories

Manage product categories including creating, retrieving, updating, and deleting categories.

### Products

Manage products with support for category association, searching, filtering, and CRUD operations.

### Cart

Manage shopping cart items by adding, updating, retrieving, and removing products from the cart.

### Orders

Create and manage customer orders, including updating order status and retrieving order information.

---

# Prerequisites

Before running the project, ensure you have the following installed:

* Node.js
* npm
* MongoDB

---

# Installation

Clone the repository:

```bash
git clone https://github.com/yassin833/E-commerce-API.git
```

Navigate to the project directory:

```bash
cd first_term_pr
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using the following variables:

| Variable    | Description            | Example                             |
| ----------- | ---------------------- | ----------------------------------- |
| PORT        | Server Port            | 5000                                |
| MONGODB_URI | MongoDB connection URL | mongodb://localhost:27017/ecommerce |
| NODE_ENV    | Environment            | development                         |

Seed the database with sample data:

```bash
npm run seed
```

Start the development server:

```bash
npm run dev
```

---

# API Endpoints

## Categories

| Method | Endpoint              |
| ------ | --------------------- |
| GET    | `/api/categories`     |
| GET    | `/api/categories/:id` |
| POST   | `/api/categories`     |
| PATCH  | `/api/categories/:id` |
| DELETE | `/api/categories/:id` |

## Products

| Method | Endpoint            |
| ------ | ------------------- |
| GET    | `/api/products`     |
| GET    | `/api/products/:id` |
| POST   | `/api/products`     |
| PATCH  | `/api/products/:id` |
| DELETE | `/api/products/:id` |

## Cart

| Method | Endpoint                     |
| ------ | ---------------------------- |
| GET    | `/api/cart`                  |
| POST   | `/api/cart/items`            |
| PATCH  | `/api/cart/items/:productId` |
| DELETE | `/api/cart/items/:productId` |
| DELETE | `/api/cart`                  |

## Orders

| Method | Endpoint          |
| ------ | ----------------- |
| GET    | `/api/orders`     |
| GET    | `/api/orders/:id` |
| POST   | `/api/orders`     |
| PATCH  | `/api/orders/:id` |
| DELETE | `/api/orders/:id` |

---

# Project Structure

```text
first_term_pr/
├── config/
├── controllers/
├── middleware/
├── models/
├── postman/
├── routes/
├── scripts/
├── utils/
├── .env
├── .gitignore
└── README.md
```

* **config/** – Configuration files.
* **controllers/** – Route handler logic.
* **middleware/** – Custom Express middleware.
* **models/** – Mongoose schemas and models.
* **postman/** – Postman collection and API documentation.
* **routes/** – Express route definitions.
* **scripts/** – Utility scripts such as database seeding.
* **utils/** – Helper functions and utilities.
* **README.md** – Project documentation.
* **.env** – Environment variables (not committed to source control).

---

# Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* Postman

---

# License

This project was developed as a course project for educational purposes.
