export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-emerald-50 px-14 py-12">
      {/* Left Circle Image */}
      <div className="flex justify-center">
        <img
          src="/front.jpg"
          alt="About Picture"
          width={360}
          height={360}
          className="rounded-full border-2 border-emerald-600 shadow-lg"
        />
      </div>

      {/* Right Text Section */}
      <div>
        <h2 className="text-4xl font-semibold text-emerald-900 mb-5">
          Learn About Us
        </h2>
        <p className="text-base text-gray-700 leading-7">
          This section introduces the project background.  
          Each page follows the same structure but uses different content.  
          Circle images highlight a softer and user-friendly design style.  
        </p>
      </div>
    </section>
  );
}
