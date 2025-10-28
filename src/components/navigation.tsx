import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  UserButton,
  SignedIn,
  SignedOut,
} from "@clerk/nextjs";
import Link from "next/link";
export const Navigation = () => {
  return (
    <nav className="bg-background border-b border-(--foreground)/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="shrink-0">
            <h1 className="text-xl font-semibold text-foreground">
              Next.js App
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton>
                  Sign In
                {/* <button className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                </button> */}
              </SignInButton>
              <SignUpButton>
                  Sign Up
                {/* <button className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                </button> */}
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/user-profile">Profile</Link>
              <SignOutButton />
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </div>
    </nav>
  );
};
