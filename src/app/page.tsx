import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-6">
      <div className="w-full max-w-2xl text-center">
        <h1 className="mb-6 text-5xl font-bold text-gray-900">
          Zero-Cost Gym Management
        </h1>
        <p className="mb-8 text-xl text-gray-600">
          A complete gym management system built with Next.js, MongoDB, and Auth.js
        </p>

        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          <Link
            href="/auth/login"
            className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Login
          </Link>
          <Link
            href="/auth/signup"
            className="inline-block rounded-lg border-2 border-blue-600 px-8 py-3 font-semibold text-blue-600 transition-colors hover:bg-blue-50"
          >
            Sign Up
          </Link>
        </div>

        <div className="space-y-2 text-left">
          <h2 className="text-2xl font-bold text-gray-900">Features</h2>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Member Management</li>
            <li>✓ QR Code Attendance Tracking</li>
            <li>✓ Class & Booking System</li>
            <li>✓ Equipment Tracking</li>
            <li>✓ Payment History (Cash/UPI)</li>
            <li>✓ Admin Dashboard</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
