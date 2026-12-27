import Link from "next/link";


export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="text-4xl font-bold">PlurEth</h1>

      <p className="mt-4 text-xl">
        PlurEth is being built to help people screen companies against their
        ethical and religious values, starting with Islamic finance principles.
      </p>
        
        <nav className="mt-6 flex gap-4"> 
          <Link href="/register" className="rounded border p-2">Register and create an account</Link>
          <Link href="/login" className="rounded border p-2">Log in if you already have an account</Link>
        </nav>

      <p className="mt-12 text-sm text-gray-500">
        PlurEth provides information only. It is not financial advice.
      </p>
    </main>
  );
}