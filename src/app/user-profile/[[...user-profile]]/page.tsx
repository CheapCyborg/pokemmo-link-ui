import { UserProfile } from '@clerk/nextjs';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UserProfilePage() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-8">
      <div className="mb-4 w-full max-w-4xl">
        <Link href="/dashboard">
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
      <UserProfile
        path="/dashboard/user-profile"
        appearance={{
          elements: {
            rootBox: 'w-full max-w-4xl',
            card: 'w-full shadow-none',
          },
        }}
      />
    </div>
  );
}
