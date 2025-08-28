"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { OccupationForm } from "@/components/auth/occupation-form";
import { Separator } from "@/components/ui/separator";

function WelcomePageContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");
  const email = searchParams.get("email");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md space-y-4">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Welcome, {name}!</CardTitle>
            <CardDescription>
              Your account has been created successfully.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Here are your registration details:</p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>
                  <strong>Name:</strong> {name}
                </li>
                <li>
                  <strong>Email:</strong> {email}
                </li>
              </ul>
            </div>
            <Button asChild className="w-full">
              <Link href="/">Back to Register</Link>
            </Button>
          </CardContent>
        </Card>

        <Separator />

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Tell us more about yourself</CardTitle>
            <CardDescription>
              This will help us personalize your experience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OccupationForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default function WelcomePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <WelcomePageContent />
        </Suspense>
    )
}
