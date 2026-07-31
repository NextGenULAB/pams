# 🏥 PAMS — Patient Appointment Management System

**PAMS** is a full-stack healthcare appointment management platform that connects **patients**, **doctors**, and **admins** in one system — making it easy to book appointments, manage consultations, and maintain quality of care through a transparent ratings system.

🔗 **Live Demo:** [pams-nextgen.vercel.app](https://pams-nextgen.vercel.app)

---

## ✨ Features

### 👤 For Patients
- Browse and search doctors by specialty
- Book, view, and manage appointments
- Rate & review doctors (1–5 stars) after completed appointments
- View doctor profiles with ratings and reviews

### 🩺 For Doctors
- Personal dashboard to manage appointments
- View patient details for upcoming consultations
- Public profile showing average rating, rating distribution, and recent reviews
- Video/voice consultation support via **Vonage**

### 🛡️ For Admins
- Manage users, doctors, and appointments
- Dedicated **Ratings Management** dashboard — search, filter, and sort all ratings
- Monitor overall rating quality and platform activity

### ⭐ Ratings System
- One rating per completed appointment (prevents duplicate/fake reviews)
- Average rating & star-distribution shown on doctor profiles and listing cards
- Admin moderation and analytics support

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | JavaScript |
| Authentication | Clerk |
| Database / ORM | Prisma |
| UI | Chakra UI, Radix UI, Tailwind CSS, Framer Motion |
| Forms & Validation | React Hook Form + Zod |
| Communication | Vonage (calls/SMS for consultations & notifications) |
| Notifications | Sonner (toasts) |
| Deployment | Vercel |

---

## 📁 Project Structure

```
pams/
├── actions/        # Server actions (ratings, appointments, etc.)
├── app/            # Next.js App Router pages
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── lib/            # Utilities, helpers, config
├── prisma/         # Prisma schema & migrations
├── public/         # Static assets
├── middleware.js    # Clerk auth middleware
├── SRS for SWE.pdf  # Software Requirements Specification
├── Wireframe.pdf     # UI/UX wireframes
└── RATINGS_SYSTEM.md # Ratings feature documentation
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/NextGenULAB/pams.git
cd pams
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root with:
```env
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

VONAGE_API_KEY=
VONAGE_API_SECRET=
```

### 4. Set up the database
```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Build the app for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

---

## 📄 Documentation

- 📋 [Software Requirements Specification (SRS)](./SRS%20for%20SWE.pdf)
- 🎨 [UI/UX Wireframes](./Wireframe%20.pdf)
- ⭐ [Ratings System Documentation](./RATINGS_SYSTEM.md)

---

## 📸 Screenshots

<p align="center">
  <img src="./PAMS Doctor Dashboard UI.png" alt="PAMS Doctor Dashboard UI" width="80%"/>
</p>

---

## 👥 Contributors

Built by **Team NextGen** at **University of Liberal Arts Bangladesh (ULAB)**.

- [@sarifulrana78](https://github.com/sarifulrana78)

---

## 📄 License

This project is developed for academic purposes as part of a Software Engineering course at ULAB.
