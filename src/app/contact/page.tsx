export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-orange-50 px-14 py-12">
      {/* Left Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-orange-900 mb-5">Stay Connected</h1>
        <p className="text-base text-gray-700 leading-7">
          The Contact page provides ways to reach out.  
          Combining text with visuals makes information easy to follow.  
          Like other pages, it keeps balance with text and a circular image.  
        </p>
      </div>

      {/* Right Circle Image */}
      <div className="flex justify-center">
        <img
          src="/front.jpg"
          alt="Contact Picture"
          width={360}
          height={360}
          className="rounded-full border-2 border-orange-500 shadow-md"
        />
      </div>
    </div>
  );
}
