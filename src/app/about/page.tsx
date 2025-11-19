import Image from "next/image"

export default function About() {
  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/photos/main-bg.jpg')" }}>
      <div className="p-8 max-w-3xl bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl text-white">
        <section className="space-y-6 pt-8 md:pt-16">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-48 h-48 shrink-0 overflow-hidden rounded-full ring-2 ring-slate-200 -mt-6 md:-mt-12">
              <Image
                src="/photos/portrait.jpg"
                alt="Portrait"
                width={240}
                height={240}
                className="w-full h-full object-cover rounded-full"
                priority
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold"> I'm Paul Robert Andrei Segovia</h1>
              <p className="mt-2 text-slate-200">
                I am a 2nd-year Information Technology student at Naga College Foundation, with a strong interest in coding and software development. I am passionate about learning new technologies, building projects, and applying my skills to solve real-world problems. I am eager to gain practical experience and contribute to innovative IT solutions.
              </p>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-white">Skills</h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 list-disc list-inside text-slate-200">
              <li>HTML & CSS</li>
              <li>JavaScript</li>
              <li>React and Next.js</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Basic UX / Accessibility</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}