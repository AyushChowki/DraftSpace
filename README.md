# MyDraftSpace

**MyDraftSpace** is a modern, full-stack blogging and draft-publishing web application built with React, Redux Toolkit, React Router, Tailwind CSS, and Appwrite. It allows users to sign up, log in, compose rich-text articles, manage drafts, and browse community posts in a clean, responsive interface.

---

## Features

- **User Authentication:** Secure sign-up, login, and session management powered by Appwrite Auth, paired with protected routes (`AuthLayout`).
- **Rich-Text Editor:** Compose and format posts effortlessly using the integrated **TinyMCE** editor.
- **Full Post Lifecycle (CRUD):** Create new articles, view all published posts, read full articles, and edit or delete your own posts.
- **Image Uploads & Storage:** Upload featured cover images for blog posts stored and served via Appwrite Storage.
- **State Management:** Centralized authentication and app state managed with **Redux Toolkit**.
- **Responsive Full-Width UI:** Clean, distraction-free reading and writing layout built with Tailwind CSS.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Routing:** React Router DOM (`createBrowserRouter`)
- **State Management:** Redux Toolkit (`react-redux`)
- **Forms & Parsing:** React Hook Form, `html-react-parser`
- **Rich-Text Editor:** TinyMCE (`@tinymce/tinymce-react`)
- **Backend as a Service (BaaS):** Appwrite (Authentication, Database, Storage)

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- An **Appwrite** project (Cloud or self-hosted) with Auth, Database/Collection, and Storage Bucket configured
- A **TinyMCE** API key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/mydraftspace.git
   cd mydraftspace
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your Appwrite and TinyMCE credentials:
   ```env
   VITE_APPWRITE_URL="https://cloud.appwrite.io/v1"
   VITE_APPWRITE_PROJECT_ID="your_project_id"
   VITE_APPWRITE_DATABASE_ID="your_database_id"
   VITE_APPWRITE_COLLECTION_ID="your_collection_id"
   VITE_APPWRITE_BUCKET_ID="your_bucket_id"
   VITE_TINYMCE_API_KEY="your_tinymce_api_key"
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## Project Structure

```text
src/
├── appwrite/        # Appwrite auth, database, and storage service wrappers
├── components/      # Reusable UI components (Header, Footer, AuthLayout, PostCard, PostForm, etc.)
├── conf/            # Environment variable configuration
├── pages/           # Route pages (Home, Login, Signup, AllPosts, AddPost, EditPost, Post)
├── store/           # Redux store and slices (authSlice)
├── App.jsx          # Main layout wrapper with Header, Outlet, and Footer
├── main.jsx         # Application entry point & router setup
└── index.css        # Global styles and Tailwind CSS imports
```

---

## Deployment

To build the project for production:

```bash
npm run build
```

The optimized static files will be generated in the `dist/` directory, ready to deploy on **Netlify**, **Vercel**, or any static hosting provider. Make sure to add your live deployment domain under **Platforms** in your Appwrite console to avoid CORS issues.

---

## License

This project is open source and available under the [MIT License](LICENSE).