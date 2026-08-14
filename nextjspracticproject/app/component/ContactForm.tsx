"use client";

import { FormEvent } from "react";

const ContactForm = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Full Name
        </label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Email Address
        </label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Subject
        </label>

        <input
          type="text"
          name="subject"
          placeholder="Enter subject"
          required
          className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-gray-700">
          Message
        </label>

        <textarea
          name="message"
          rows={5}
          placeholder="Tell us about your requirement"
          required
          className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Send Message
      </button>

    </form>
  );
};

export default ContactForm;