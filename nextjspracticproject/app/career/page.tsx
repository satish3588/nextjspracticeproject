const jobs = [
  {
    title: "React JS Developer",
    location: "Pune / Remote",
    experience: "2+ Years",
  },
  {
    title: "Next.js Developer",
    location: "Pune / Remote",
    experience: "2+ Years",
  },
  {
    title: "Node.js Developer",
    location: "Pune / Remote",
    experience: "3+ Years",
  },
];

export default function Career() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold">
          Build Your Career With Us
        </h1>

        <p className="mt-4 max-w-2xl text-gray-600">
          Join our team and work on challenging projects while growing
          your technical and professional skills.
        </p>

        <div className="mt-12 space-y-4">
          {jobs.map((job) => (
            <div
              key={job.title}
              className="flex flex-col justify-between gap-4 rounded-xl border p-6 md:flex-row md:items-center"
            >
              <div>
                <h2 className="text-xl font-semibold">
                  {job.title}
                </h2>

                <p className="mt-2 text-gray-600">
                  {job.location} • {job.experience}
                </p>
              </div>

              <button className="rounded-lg bg-blue-600 px-5 py-3 text-white">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}