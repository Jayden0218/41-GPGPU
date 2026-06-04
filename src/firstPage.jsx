export default function FirstPage() {
  return (
    <section className="w-full flex justify-between h-screen relative text-white z-50 py-7 px-12">
      {/* Left Side */}
      <div className="flex flex-1">
        <h1>@Coded by JaydenOoi</h1>
      </div>

      {/* Right Side */}
      <div className="flex gap-17">
        <h1>Projects</h1>
        <h1>About</h1>
        <h1>Blog</h1>
        <h1>Contact</h1>
      </div>
    </section>
  );
}
