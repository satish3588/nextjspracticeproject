export default function About() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold">About Our Company</h1>

        <p className="mt-6 max-w-3xl text-lg text-gray-600">
          We are a technology-driven company focused on creating
          innovative, scalable, and user-friendly digital solutions.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-xl border p-6">
            <h2 className="text-2xl font-semibold">Our Mission</h2>

            <p className="mt-4 text-gray-600">
              Our mission is to help businesses use technology to
              simplify processes, improve productivity, and create
              better customer experiences.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="text-2xl font-semibold">Our Vision</h2>

            <p className="mt-4 text-gray-600">
              We aim to become a trusted technology partner for
              organizations looking to transform their businesses.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="text-2xl font-semibold">Our Values</h2>

            <p className="mt-4 text-gray-600">
              Innovation, transparency, teamwork, customer satisfaction,
              and continuous learning are at the heart of our company.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}