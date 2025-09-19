export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-slate-50 px-14 py-12">
      {/* Left Text Section */}
      <div>
        <h1 className="text-5xl font-extrabold text-purple-900 mb-5">
          Hello from Home
        </h1>
        <p className="text-base text-gray-600 leading-7">
          This is the main landing page of the site.  
          The layout is built with Next.js and styled using Tailwind CSS.  
          A clean two-column structure keeps the design simple and professional.  
        </p>
      </div>

      {/* Right Circle Image */}
      <div className="flex justify-center">
        <img
          src="/front.jpg"
          alt="Home Picture"
          width={360}
          height={360}
          className="rounded-full border-2 border-purple-500 shadow-xl"
        />
      </div>
    </main>
  );
}
