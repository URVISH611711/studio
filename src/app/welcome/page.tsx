"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { OccupationForm } from "@/components/auth/occupation-form";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function WelcomePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const name = searchParams.get("name");
  const email = searchParams.get("email");

  const handleLogout = () => {
    router.push("/");
  };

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

        <Button variant="outline" className="w-full" onClick={handleLogout}>
          Log Out
        </Button>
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
