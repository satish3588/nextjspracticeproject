import Hero from "./component/Hero";
import ServiceCard from "./component/ServiceCard";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, responsive, and scalable web applications built with the latest technologies.",
  },
  {
    title: "Mobile Development",
    description:
      "User-friendly mobile applications designed for modern business requirements.",
  },
  {
    title: "Cloud Solutions",
    description:
      "Secure and scalable cloud solutions that help businesses improve performance.",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Services */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-semibold text-blue-600">
              WHAT WE DO
            </p>

            <h2 className="mt-2 text-3xl font-blue text-red-900">
              Our Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              We provide reliable technology solutions designed to
              solve real business problems.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl bg-blue-600 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Let's discuss your requirements and build something
            valuable together.
          </p>
        </div>
      </section>
    </main>
  );
}