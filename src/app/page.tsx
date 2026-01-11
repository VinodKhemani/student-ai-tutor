import Header from "@/components/header";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex h-[80vh] flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-4xl font-bold">
          Stuck on a problem?
        </h1>
        <p className="text-zinc-400 max-w-xl">
          Get step-by-step explanations powered by AI.
        </p>
        <Link href="/solve" className="rounded-lg bg-indigo-600 px-6 py-3 font-medium hover:bg-indigo-500">
        Solve a Problem
        </Link>
      </main>
    </>
  );
}
