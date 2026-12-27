"use client";
import { useState } from "react";
import Link from "next/link";

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
}

export default function RegisterPage() {
  const [message, setMessage] = useState("");
  async function register(formData: FormData) {
    await fetch("/api/auth/csrf/");

    const response = await fetch("/api/auth/register/", {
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
      setMessage("Your registration was successful.");
    } else if (response.status === 400) {
      const data = await response.json();
      setMessage(Object.values(data).flat().join(" "));
    } else {
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="mb-4 text-2xl font-bold">Create an account</h1>
      <form action={register} className="flex flex-col gap-4">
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
            autoComplete="new-password"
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
        Already registered?{" "}
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
