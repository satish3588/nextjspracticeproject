import Link from "next/link";

interface JobCardProps {
  title: string;
  location: string;
  experience: string;
  type: string;
}

const JobCard = ({
  title,
  location,
  experience,
  type,
}: JobCardProps) => {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {title}
          </h3>

          <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
            <span>📍 {location}</span>
            <span>💼 {type}</span>
            <span>🎯 {experience}</span>
          </div>
        </div>

        <Link
          href="/contact"
          className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
        >
          Apply Now
        </Link>

      </div>
    </div>
  );
};

export default JobCard;