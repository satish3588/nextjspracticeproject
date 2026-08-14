interface ServiceCardProps {
  title: string;
  description: string;
}

const ServiceCard = ({
  title,
  description,
}: ServiceCardProps) => {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
        <span className="text-xl font-bold text-blue-600">
          ✓
        </span>
      </div>

      <h3 className="text-xl font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-600">
        {description}
      </p>

      <button className="mt-5 font-semibold text-blue-600 transition hover:text-blue-800">
        Learn More →
      </button>
    </div>
  );
};

export default ServiceCard;