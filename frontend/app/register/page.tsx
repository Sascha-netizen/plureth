"use client";

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
}

export default function RegisterPage() {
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

    console.log(response.status, await response.text());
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
      </form>
    </main>
  );
}
