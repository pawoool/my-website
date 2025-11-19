import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/photos/main-bg.jpg')" }}>
      <div className="p-12 max-w-3xl bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl text-white text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold">Hi — this is my web</h1>
        <p className="mt-4 text-lg text-slate-200">Please see the left side for more infos.</p>
      </div>
    </div>
  );
}
