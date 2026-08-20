"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui";

export function LogoutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to logout");
      }

      router.push("/");
      router.refresh();
    } catch (caught) {
      const message =
        caught instanceof Error ? caught.message : "Something went wrong";
      setError(message);
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={handleLogout}
        disabled={isLoading}
        loading={isLoading}
        className="gh-button--logout"
      >
        {isLoading ? "Logging out..." : "Logout"}
      </Button>
      {error && (
        <p className="gh-form__error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
