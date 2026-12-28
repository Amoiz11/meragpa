'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center max-w-md w-full">
        <h2 className="text-2xl font-bold text-[#14121F] mb-4">Something went wrong!</h2>
        <p className="text-[#6B6785] mb-8">
          We encountered an unexpected error. Please try again or refresh the page.
        </p>
        <Button onClick={() => reset()} fullWidth>
          Try again
        </Button>
      </div>
    </div>
  );
}
