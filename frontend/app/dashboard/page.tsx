"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
}

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const response = await fetch("/api/auth/me/");
      if (!response.ok) {
        router.replace("/login");
      }
    }
    checkUser();
  }, [router]);

  async function logout() {
    await fetch("/api/auth/csrf/");

    const response = await fetch("/api/auth/logout/", {
      method: "POST",
      headers: { "X-CSRFToken": getCookie("csrftoken") ?? "" },
    });

    if (response.ok) {
      router.replace("/login");
    }
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <button onClick={logout} className="mt-4 rounded border p-2">
        Log out
      </button>
    </main>
  );
}
