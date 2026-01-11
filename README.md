Here is a comprehensive `README.md` file based on the code provided. It covers the full-stack architecture, setup instructions, and key features.

---

# Developer Portfolio

A modern, full-stack developer portfolio application built to showcase projects, blogs, and contact information. The application features a responsive React frontend with a terminal-themed hero section and a robust Spring Boot backend that handles dynamic content, GitHub integration, and email notifications.

## 🚀 Tech Stack

### Frontend

* **Framework:** React (v18)
* **Build Tool:** Vite
* **Styling:** Tailwind CSS
* **Icons:** Lucide React
* **HTTP Client:** Native Fetch API

### Backend

* **Framework:** Spring Boot (v3.5.5)
* **Language:** Java 21
* **Database:** MongoDB
* **Reactive Client:** Spring WebFlux (WebClient) for GitHub API integration
* **Email:** Spring Boot Starter Mail

---

## ✨ Key Features

1. **Interactive Hero Section:**
* Features a unique "Terminal" style introduction with typing and minimizing/maximizing animations.


2. **Dynamic Project Showcase:**
* Automatically fetches and synchronizes public repositories from your GitHub account via the backend.
* Displays star counts, forks, and language details.


3. **Blog System:**
* Full CRUD capabilities for blog posts.
* Supports tagging, slugs for clean URLs, and publication status (DRAFT/PUBLISHED).


4. **Contact System:**
* Functional contact form that saves messages to the database.
* Sends real-time email notifications to the administrator upon submission.


5. **Responsive Design:**
* Fully mobile-responsive navbar and layout using Tailwind CSS.



---

## wd 📂 Project Structure

```text
root/
├── pf_fe/portfolio/          # Frontend React Application
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # UI Components (Hero, Projects, Blog, etc.)
│   │   ├── hooks/            # Custom React Hooks (useProjects, useBlogs)
│   │   ├── services/         # API integration logic
│   │   └── ...
│   └── ...
└── portfolio_backend/        # Backend Spring Boot Application
    ├── src/main/java/        # Java Source Code
    │   ├── com.example.blog      # Blog logic
    │   ├── com.example.contact   # Contact & Email logic
    │   ├── com.example.github    # GitHub API integration
    │   └── ...
    └── pom.xml               # Maven configuration

```

---

## 🛠️ Setup & Installation

### Prerequisites

* Node.js & npm
* Java JDK 21
* Maven
* MongoDB (Running locally or Atlas URL)

### 1. Backend Setup (`portfolio_backend`)

1. Navigate to the backend directory:
```bash
cd portfolio_backend

```


2. Configure your environment variables in `src/main/resources/application.properties` (you may need to create this file if it's missing or use environment variables). You need to define:
* MongoDB connection URI.
* GitHub Personal Access Token (for fetching repos).
* Mail server credentials (for sending contact emails).


*Example configuration:*
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/portfolio_db
github.api.token=your_github_token_here
spring.mail.host=smtp.gmail.com
spring.mail.username=your_sender_email@gmail.com
spring.mail.password=your_app_password

```


3. Build and run the application:
```bash
./mvnw spring-boot:run

```


The backend will start on **port 8080**.

### 2. Frontend Setup (`pf_fe/portfolio`)

1. Navigate to the frontend directory:
```bash
cd pf_fe/portfolio

```


2. Install dependencies:
```bash
npm install

```


3. Run the development server:
```bash
npm run dev

```


The frontend will start (usually on **port 5173**).

> **Note:** The frontend is configured (`vite.config.js`) to proxy `/api` requests to `http://localhost:8080` to avoid CORS issues during development.

---

## 📡 API Endpoints

### GitHub Projects

* `GET /api/projects`: Retrieves the list of synced GitHub repositories.
* *Note: The backend has a scheduled task (`@Scheduled`) that fetches updates from GitHub every 24 hours.*



### Blogs

* `GET /blogs`: Get all blog posts.
* `GET /blogs/{id}`: Get a specific post by ID.
* `GET /blogs/slug/{slug}`: Get a post by its URL slug.
* `POST /blogs`: Create a new blog post.

### Contact

* `POST /contact`: Submit a new contact message.
* *Payload:* `{ "name": "...", "email": "...", "message": "..." }`



---

## 🤝 Contribution

Feel free to fork this repository and customize it for your own portfolio!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
