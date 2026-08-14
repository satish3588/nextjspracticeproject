const services = [
  {
    title: "Web Development",
    description:
      "Modern, responsive, and scalable web applications using the latest technologies.",
  },
  {
    title: "Mobile App Development",
    description:
      "User-friendly mobile applications designed for Android and iOS platforms.",
  },
  {
    title: "UI/UX Design",
    description:
      "Clean and intuitive interfaces focused on excellent user experiences.",
  },
  {
    title: "Cloud Solutions",
    description:
      "Secure and scalable cloud solutions that support business growth.",
  },
  {
    title: "Software Consulting",
    description:
      "Technical guidance to help businesses choose the right technology and architecture.",
  },
  {
    title: "Application Maintenance",
    description:
      "Continuous monitoring, optimization, security, and support for existing applications.",
  },
];

export default function Services() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold">Our Services</h1>

        <p className="mt-4 max-w-2xl text-gray-600">
          We provide end-to-end technology services to help companies
          build, launch, and scale digital products.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border p-6 transition hover:shadow-lg"
            >
              <h2 className="text-xl font-semibold">
                {service.title}
              </h2>

              <p className="mt-3 text-gray-600">
                {service.description}
              </p>

              <button className="mt-6 font-medium text-blue-600">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}