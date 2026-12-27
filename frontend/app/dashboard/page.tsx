"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const response = await fetch("/api/auth/me/");   // which endpoint says who you are?
      if (!response.ok) {                             // when should we send them away?
        router.replace("/login");               // and where to?
      }
    }
    checkUser();
  }, [router]);

  return (
        <main className="mx-auto max-w-sm p-8">
            <h1 className="text-2xl font-bold">Dashboard</h1>
        </main>
  );
}
    
    
    
    
   