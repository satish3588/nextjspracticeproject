import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">

        {/* Company */}
        <div>
          <h2 className="text-xl font-bold text-blue-400">
            TechCompany
          </h2>

          <p className="mt-4 leading-7 text-gray-400">
            We build modern digital solutions that help businesses
            grow, innovate, and succeed.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="font-semibold">
            Company
          </h3>

          <div className="mt-4 space-y-3">
            <Link
              href="/about"
              className="block text-gray-400 hover:text-white"
            >
              About
            </Link>

            <Link
              href="/career"
              className="block text-gray-400 hover:text-white"
            >
              Career
            </Link>

            <Link
              href="/contact"
              className="block text-gray-400 hover:text-white"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold">
            Services
          </h3>

          <div className="mt-4 space-y-3 text-gray-400">
            <p>Web Development</p>
            <p>Mobile Development</p>
            <p>Cloud Solutions</p>
            <p>Software Consulting</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold">
            Contact
          </h3>

          <div className="mt-4 space-y-3 text-gray-400">
            <p>info@techcompany.com</p>
            <p>+91 98765 43210</p>
            <p>Pune, Maharashtra, India</p>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-gray-500">
          © 2026 TechCompany. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;