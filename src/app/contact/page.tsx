export default function Contact() {
  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/photos/main-bg.jpg')" }}>
      <div className="p-8 max-w-md bg-black/60 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl text-white">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>

      <p className="mb-4">You can reach me via email, phone, or social media. I usually reply within a few business days.</p>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-slate-300">📧</span>
          <span className="text-slate-200">psegovia@gbox.ncf.edu.ph</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-slate-300">📞</span>
          <a href="tel:+639270732725" className="text-sky-300 underline">+63 927 073 2725</a>  send gcash LOL
        </div>

        <div className="flex items-center gap-3">
          <span className="text-slate-300">🔗</span>
          <span>Social:</span>
          <a
            href="https://www.facebook.com/share/1D6mdpj9Tq/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 underline"
          >
            Facebook
          </a>
        </div>
      </div>
      </div>
    </div>
  );
}
