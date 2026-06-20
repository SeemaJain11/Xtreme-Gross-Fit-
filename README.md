# Zero-Cost Gym Management System - Setup Instructions

This is a complete gym management system built with Next.js 15, TypeScript, and free-tier services.

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **Database**: MongoDB Atlas (Free Tier)
- **Authentication**: Auth.js with JWT Sessions
- **Image Storage**: Cloudinary Free Tier (or public folder)
- **Maps**: OpenStreetMap + Leaflet.js
- **Email**: Resend Free Tier
- **Hosting**: Vercel Free

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
MONGODB_URI=your-mongodb-connection-string
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

### 3. Generate NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- ✅ Member Management
- ✅ QR Code Attendance System
- ✅ Authentication with JWT
- ✅ MongoDB Integration
- ✅ API Routes for Backend
- ✅ Responsive UI with Tailwind CSS

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── members/
│   │   └── attendance/
│   ├── auth/
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
├── lib/
│   ├── db/
│   │   ├── models/
│   │   └── connect.ts
│   └── auth/
└── utils/
```

## API Routes

### Authentication

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Members

- `GET /api/members` - Get all members
- `POST /api/members` - Create new member

### Attendance

- `POST /api/attendance` - Check-in member
- `GET /api/attendance` - Get attendance records

## Environment Variables

See `.env.example` for complete list. Key variables:

- `MONGODB_URI` - MongoDB Atlas connection string
- `NEXTAUTH_SECRET` - JWT secret for Auth.js
- `NEXTAUTH_URL` - Application URL
- `RESEND_API_KEY` - Resend email API key (optional)
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` - Cloudinary config (optional)

## Free-Tier Services Setup

### MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free account and cluster
3. Get connection string
4. Add to `.env.local`

### Resend (Email)

1. Go to [resend.com](https://resend.com)
2. Sign up for free account
3. Get API key
4. Add `RESEND_API_KEY` to `.env.local`

### Cloudinary (Images)

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Get cloud name and API key
4. Add to `.env.local`

## Deployment on Vercel

```bash
npm run build
git push origin main
```

Then connect your GitHub repo on Vercel dashboard.

## Notes

- All costs are zero for initial setup
- Use OpenStreetMap instead of Google Maps
- QR code attendance tracking included
- Custom CMS for blog posts
- Cash/UPI payment support (no gateway needed)
- Self-hosted analytics optional

## Support

For issues or questions, check the documentation or create an issue in the repository.
