import Link from "next/link";


const Hero = () => {
  return (
    <section className="bg-slate-900 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">

          <p className="mb-5 font-semibold tracking-wider text-blue-400">
            INNOVATION • TECHNOLOGY • GROWTH
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            We Build Digital Solutions That Help Businesses Grow
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            We help businesses transform their ideas into powerful,
            scalable, and user-friendly digital products using modern
            technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-slate-900"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;