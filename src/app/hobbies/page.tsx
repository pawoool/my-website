import Image from "next/image";

const images = [
  "/photos/hobbies/setup-1.png",
  "/photos/hobbies/setup-2.png",
  "/photos/hobbies/setup-3.png",
  "/photos/hobbies/setup-4.png",
  "/photos/hobbies/setup-5.png",
];

export default function Hobbies() {
  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/photos/main-bg.jpg')" }}>
      <div className="rounded-2xl bg-black/80 p-1">
        <div className="p-8 max-w-5xl bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl text-white w-full">
          <section className="space-y-6">
            <h1 className="text-2xl font-bold">Optimizing My Gaming Setup</h1>

            <p className="text-slate-200">One of my hobbies is customizing and improving my gaming setup. I enjoy testing different peripherals, adjusting settings, and upgrading my desk to make my experience more comfortable and efficient. Scroll the photos for a closer look!</p>

            <div className="relative">
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-1 py-2">
                {images.map((src, idx) => (
                  <figure key={src} className="snap-center flex-shrink-0 w-[min(92vw,720px)] overflow-hidden rounded-lg bg-white/5">
                      <div className="relative w-full h-[62vw] md:h-96 lg:h-[36rem] flex items-center justify-center bg-black">
                        <Image
                          src={src}
                          alt={idx < 4 ? `Hobby photo ${idx + 1}` : `Full setup`}
                          fill
                          sizes="(min-width: 1200px) 720px, (min-width: 640px) 50vw, 100vw"
                          className="object-contain p-2"
                        />
                      </div>
                    <figcaption className="p-2 text-sm text-slate-300">{idx < 4 ? `Photo ${idx + 1}` : `Full setup`}</figcaption>
                  </figure>
                ))}
              </div>

              
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
