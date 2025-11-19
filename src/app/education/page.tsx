export default function Education() {
    return (
        <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/photos/main-bg.jpg')" }}>
            <div className="p-8 max-w-3xl bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl text-white">
                <section className="mx-auto max-w-3xl space-y-6">
                    <h1 className="text-2xl font-bold">Education</h1>

                    <div className="space-y-4">
                        <article className="rounded-lg bg-white/5 p-4">
                            <h3 className="font-semibold text-white">Bachelor of Science in Information Technology</h3>
                            <p className="mt-0 text-slate-200">Naga College Foundation </p>
                            <p className="mt-0 text-slate-200">Camarines Sur Naga City</p>
                        </article>

                        <article className="rounded-lg bg-white/5 p-4">
                            <h3 className="font-semibold text-white">Relevant coursework:</h3>
                            <ul className="mt-2 list-disc list-inside text-slate-200">
                                <li>Data Structures</li>
                                <li>Web Development</li>
                                <li>Databases</li>
                            </ul>
                        </article>
                    </div>
                </section>
            </div>
        </div>
    )
}