"use client";

export default function RegisterPage() {
  function register(formData: FormData) {
    const email = formData.get("email");
    console.log("Submitting", email);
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
