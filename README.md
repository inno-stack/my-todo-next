# ✅ My Todo App — Next.js + Supabase

A modern, full-stack **Todo Management App** built with **Next.js 14**, **Supabase**, **Tailwind CSS**, and **TypeScript**.  
It features secure authentication, real-time CRUD operations, and a clean responsive UI.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20Auth-green?style=flat-square&logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

## 🚀 Features

- 🔐 **Authentication** — Sign up, Login, and Logout with Supabase Auth
- 🧠 **CRUD Operations** — Add, Edit, Delete, and Toggle Todo completion
- 🕒 **Timestamps** — Automatic `created_at` and `updated_at` columns
- 📱 **Responsive Design** — Mobile-first interface using Tailwind CSS
- 🌗 **UI Components** — Clean, reusable components with animations
- ⚡ **Real-time Updates (optional)** — Powered by Supabase subscriptions
- ☁️ **Deployed on Vercel** — Lightning-fast global hosting

---

## 🧩 Tech Stack

| Layer            | Technology                   |
| ---------------- | ---------------------------- |
| **Frontend**     | Next.js 14 (App Router)      |
| **Backend / DB** | Supabase (PostgreSQL + Auth) |
| **Styling**      | Tailwind CSS                 |
| **Language**     | TypeScript                   |
| **Hosting**      | Vercel                       |
| **Auth**         | Supabase Email/Password Auth |

---

## 📁 Project Structure

src/
├── app/
│ ├── login/
│ │ └── page.tsx
│ ├── signup/
│ │ └── page.tsx
│ ├── dashboard/
│ │ └── page.tsx
│ └── globals.css
├── components/
│ ├── PasswordInput.tsx
│ ├── LoadingOverlay.tsx
│ └── TodoItem.tsx
├── hooks/
│ └── useAuth.ts
├── lib/
│ └── supabase.ts
└── types/
└── todo.ts

## ⚙️ Environment Variables

Create a `.env.local` file in your project root and add:

```bash
NEXT_PUBLIC_SUPABASE_URL=https:
NEXT_PUBLIC_SUPABASE_ANON_KEY=
contact for this

🧠 Database Schema (Supabase)

Run this SQL in Supabase SQL Editor:
create table todos (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  description text,
  priority text default 'normal',
  completed boolean default false,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now()
);

Clone the repository
git clone https://github.com/yourusername/my-todo-next.git
cd my-todo-next

Install dependencies
npm install

Run development server
npm run dev

Open in browser
http://localhost:3000


📸 Screenshots
| Login Page                           | Dashboard                                    |
| ------------------------------------ | -------------------------------------------- |
| ![Login](./public/screens/login.png) | ![Dashboard](./public/screens/dashboard.png) |



🧩 Possible Improvements

✅ Real-time sync using Supabase on('*') subscriptions

✅ Add task categories & filtering

✅ Add dark/light mode toggle

✅ Offline support with local storage

✅ Migrate to shadcn/ui for refined UI components


🧑‍💻 Author

Izuchukwu Innocent
Frontend Developer | React & Next.js Enthusiast
📧 Email Me

🌐 Portfolio

🐙 GitHub: https://github.com/inno-stack/
```
