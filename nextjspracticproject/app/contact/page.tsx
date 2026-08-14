export default function Contact() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold">Contact Us</h1>

        <p className="mt-4 text-gray-600">
          Have a project or business requirement? Talk to our team.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">
              Let's Work Together
            </h2>

            <p className="mt-4 text-gray-600">
              Tell us about your project, requirements, and business
              goals. Our team will get back to you.
            </p>

            <div className="mt-8 space-y-4">
              <p>
                <strong>Email:</strong> info@company.com
              </p>

              <p>
                <strong>Phone:</strong> +91 98765 43210
              </p>

              <p>
                <strong>Location:</strong> Pune, Maharashtra, India
              </p>
            </div>
          </div>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-lg border px-4 py-3"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-lg border px-4 py-3"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full rounded-lg border px-4 py-3"
            />

            <textarea
              placeholder="Tell us about your requirement"
              rows={5}
              className="w-full rounded-lg border px-4 py-3"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}