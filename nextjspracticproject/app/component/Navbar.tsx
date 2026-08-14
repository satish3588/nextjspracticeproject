import Link from "next/link";

const Navbar = () => {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          TechCompany
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-gray-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-gray-700 transition hover:text-blue-600"
          >
            About
          </Link>

          <Link
            href="/services"
            className="text-gray-700 transition hover:text-blue-600"
          >
            Services
          </Link>

          <Link
            href="/career"
            className="text-gray-700 transition hover:text-blue-600"
          >
            Career
          </Link>

          <Link
            href="/contact"
            className="text-gray-700 transition hover:text-blue-600"
          >
            Contact
          </Link>
        </nav>

        {/* Contact Button */}
        <Link
          href="/contact"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
};

export default Navbar;