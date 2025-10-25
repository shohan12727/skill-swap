# 🌻 SkillSwap – A Local Skill Exchange Platform  
**Assignment Category:** 

An interactive platform that allows individuals to offer, learn, and exchange skills within their local community. From guitar lessons and yoga to coding or language exchange, SkillSwap makes local learning and sharing easier than ever.  

---

## 🚀 Live Demo  
🔗 **Live Site:** https://skill-swap001.netlify.app/
---
💻 **GitHub Repository:** https://github.com/programming-hero-web-course2/b12-a9-firesheild-shohan12727
---

## 🎯 Project Purpose  
The goal of **SkillSwap** is to create a community-driven platform where people can teach or learn practical skills locally. Users can browse listings, view detailed skill information, and connect with skill providers directly. The app provides authentication, dynamic routing, and smooth UX through a fully responsive single-page application.  

---

## 🧩 Key Features  

### 🏠 Home Page  
- **Hero Slider:** Implemented using Swiper for engaging visuals.  
- **Popular Skills Section:** Displays cards with skill name, image, price, and rating.  
- **Top Rated Providers:** Highlights best-rated providers (static/fake JSON data).  
- **How It Works:** Explains the platform flow visually.  
- **Extra Section:** Includes one additional relevant section for a more complete experience.  

---

### 🔐 Authentication  
- **Signup:** Users can register with Name, Email, Password, and Photo URL.  
  - Password Validation:
    - Must contain at least one uppercase letter.  
    - Must contain at least one lowercase letter.  
    - Must be at least 6 characters long.  
- **Login:** Users can log in via email/password or **Google Sign-In**.  
- **Forgot Password:**  
  - Redirects to a reset password page.  
  - Pre-fills email if provided from the login page.  
  - On clicking "Reset Password," redirects users to Gmail.  
- **Password Visibility Toggle:** Eye button integrated in both Login and Signup forms.  

---

### 👤 My Profile Page  
- Displays user **Name**, **Email**, and **Profile Image**.  
- Includes an **Update Profile** button to edit user details (name and image) via Firebase `updateProfile()`.  

---

### 💬 Skill Listings  
- Data generated from a custom JSON file (minimum 6 skill objects).  
- Each skill includes:  
  - `skillName`, `providerName`, `price`, `rating`, `slotsAvailable`, `description`, `image`, and `category`.  
- Dynamic skill pages (protected routes) show detailed information for each skill.  

---

### 🔒 Protected Routes  
- Skill Details pages are accessible only for logged-in users.  
- Unauthenticated users are redirected to the login page, and upon successful login, they return to their desired route.  

---

### 📞 Footer Section  
- Contains contact details, social links, and a privacy policy.  
- Persistent across all routes without reload crashes.  

---

## 🧱 Tech Stack  

### Frontend  
- **React.js** – Component-based SPA architecture.  
- **React Router** – For dynamic route management and SPA navigation.  
- **Tailwind CSS + DaisyUI** – For modern, responsive design.  
- **Firebase Authentication** – For secure user login and signup.  

---


## 🔐 Environment Variables  
All Firebase configuration keys are securely stored in `.env` files.  

### 2200 + lines of organized code