import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            404
          </h1>
          <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Page Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/en"
            className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Go to Homepage
          </Link>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            Or try these languages:
            <div className="mt-2 space-x-4">
              <Link href="/en" className="text-primary hover:underline">
                English
              </Link>
              <Link href="/ne" className="text-primary hover:underline">
                नेपाली
              </Link>
              <Link href="/hi" className="text-primary hover:underline">
                हिन्दी
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}