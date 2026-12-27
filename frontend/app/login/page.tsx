"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from 'next/link';

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
}

export default function Login() {
  const [message, setMessage] = useState("");
  const router = useRouter();
  async function login(formData: FormData) {
    await fetch("/api/auth/csrf/");

    const response = await fetch("/api/auth/login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken") ?? "",
      },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    if (response.ok) {
      router.push("/dashboard");
    } else if (response.status === 400) {
      const data = await response.json();
      setMessage(Object.values(data).flat().join(" "));
    } else {
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="mb-4 text-2xl font-bold">Login</h1>
      <form action={login} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded border p-2"
          />
        </label>
        <label className="flex flex-col gap-1">
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="rounded border p-2"
          />
        </label>
        <button type="submit" className="rounded border p-2">
          Submit
        </button>
        <p> {message} </p>
      </form>
      <p className="mt-4">
        No account yet?{" "}
        <Link href="/register" className="underline">
          Register
        </Link>
      </p>
    </main>
  );
}
