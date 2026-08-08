# YatraStay 🧳 | Full-Stack Travel Stay Booking Platform

**YatraStay** is a modern, feature-rich Airbnb-inspired web application designed to simulate real-world rental platform functionality. Discover, list, and manage beautiful stays from around the world with a responsive UI and robust backend.

---

## 🚀 Features

- **User Authentication:** Secure Sign Up, Login, and Logout functionality using **Passport.js**.
- **CRUD Operations:**
  - **Listings:** Create, Read, Update, and Delete property listings.
  - **Reviews:** Users can leave ratings and reviews for properties.
- **Image Uploads:** Support for image uploads (Cloudinary integration ready).
- **MVC Architecture:** Clean and organized code structure using Model-View-Controller pattern.
- **Form Validation:**
  - **Client-side:** Bootstrap validation.
  - **Server-side:** Robust validation using **Joi** schemas.
- **Flash Messages:** Interactive user feedback (success/error popups) using `connect-flash`.
- **Responsive Design:** Fully responsive layout built with **Bootstrap 5** and custom CSS.
- **Session Management:** Secure session handling with `express-session`.

---

## 🏗️ Tech Stack

### Frontend
- **EJS (Embedded JavaScript):** Dynamic templating.
- **Bootstrap 5:** Responsive UI framework.
- **CSS3:** Custom styling and aesthetics.
- **JavaScript:** Interactive DOM manipulation (Bootstrap tooltips, validation).

### Backend
- **Node.js:** Runtime environment.
- **Express.js:** Web application framework.
- **MongoDB & Mongoose:** NoSQL Database and ODM.
- **Passport.js:** Authentication middleware.
- **Joi:** Data validation.

### Utilities
- **Cloudinary:** Cloud storage for images (configured).
- **Multer:** Middleware for handling `multipart/form-data`.
- **Faker:** (Optional) Data seeding.

---

## ⚡ Getting Started

Follow these steps to set up the project locally.

### 1. Clone the Repository
```bash
git clone https://github.com/Darshit-2610/YatraStay.git
cd YatraStay
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add the following credentials:

```env
# Cloudinary Credentials (for Image Uploads)
CLOUD_NAME=your_cloud_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRET=your_api_secret

# Database (Required for Cloud DB, otherwise app defaults to Local MongoDB)
ATLASDB_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/YatraStay

# Map Integration (MapTiler API Key)
MAPTILER_API_KEY=your_maptiler_api_key

# Session Security
SECRET=mysupersecretcode
```

### 4. Seed the Database
Initialize the database with sample data:
```bash
node init/index.js
```

### 5. Start the Server
```bash
npm start
```
*The server will start at `http://localhost:8080`*

---

## 📝 Project Structure

```
YatraStay/
├── controllers/      # Route logic (MVC)
├── init/             # Database seeding scripts
├── models/           # Mongoose schemas (Listing, User, Review)
├── public/           # Static assets (CSS, JS, Images)
├── routes/           # Express routes
├── utils/            # Helper functions (Async wrap, Error classes)
├── views/            # EJS Templates
│   ├── includes/     # Partials (Navbar, Footer, Flash)
│   ├── layouts/      # Main layout boilerplate
│   ├── listings/     # Listing-related views
│   └── users/        # User auth views
├── app.js            # Main application entry point
├── middleware.js     # Auth and validation middleware
├── schema.js         # Joi validation schemas
└── .env              # Environment variables
```

---

## 💡 Future Improvements
- [ ] Email Notifications.
- [ ] Advanced Search & Filtering.
- [ ] Payment Gateway Integration.
- [ ] User Profile Management.
- [ ] Advanced Search & Filtering.

---

## 🙌 Credits
- [Bootstrap](https://getbootstrap.com/)
- [Font Awesome](https://fontawesome.com/)
- [Unsplash](https://unsplash.com/) for sample images

---

## 📄 License
This project is licensed under the **MIT License**.

---

### 🔖 Made with ❤️ by Darshit

---

**Feel free to fork, star, and contribute!**
