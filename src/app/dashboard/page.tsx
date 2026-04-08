"use client";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            Welcome to Acme
          </h1>
          <p className="text-lg text-gray-600">
            You're successfully logged in to your dashboard.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-200">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-100">
              <span className="text-2xl">✓</span>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              Account Created
            </h2>
            <p className="text-sm text-gray-600">
              Your account is set up and ready to use.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-200">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
              <span className="text-2xl">📧</span>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              Email Verified
            </h2>
            <p className="text-sm text-gray-600">
              Your email address has been verified.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-200">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <span className="text-2xl">🚀</span>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              Get Started
            </h2>
            <p className="text-sm text-gray-600">
              Explore our features and start building.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm border border-gray-200">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            Getting Started Checklist
          </h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </span>
              <span className="text-gray-700">Create your account</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </span>
              <span className="text-gray-700">Verify your email</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </span>
              <span className="text-gray-700">Complete your profile</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-gray-400">
                •
              </span>
              <span className="text-gray-500">Invite team members</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-gray-400">
                •
              </span>
              <span className="text-gray-500">Create your first project</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
