import Image from "next/image";
import logo from "../image/tech.png"

export default function Navbar() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="font-bold text-xl">
            <Image src={logo} alt="Tech Hand Logo" width={120} height={8} />
        </h1>

        <nav className="hidden md:flex gap-6 text-sm">
          <a href="/">Home</a>
          <a href="/services">Services</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </nav>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Login
        </button>
      </div>
    </header>
  );
}