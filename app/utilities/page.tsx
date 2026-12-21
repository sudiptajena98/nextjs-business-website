
import {
  Calculator,
  CalendarDays,
  FileText,
  Scale,
  Clock,
  Search,
  ArrowRight,
} from "lucide-react";

const utilities = [
  {
    title: "Legal Fee Calculator",
    description:
      "Estimate legal service fees and understand potential consultation costs.",
    icon: Calculator,
    category: "Calculator",
  },
  {
    title: "Date Calculator",
    description:
      "Calculate the number of days between two important dates.",
    icon: CalendarDays,
    category: "Date Tool",
  },
  {
    title: "Document Checklist",
    description:
      "Check the important documents required for different legal processes.",
    icon: FileText,
    category: "Document Tool",
  },
  {
    title: "Legal Information",
    description:
      "Explore useful legal information and understand common legal terms.",
    icon: Scale,
    category: "Legal Tool",
  },
  {
    title: "Deadline Tracker",
    description:
      "Keep track of important legal dates and upcoming deadlines.",
    icon: Clock,
    category: "Time Tool",
  },
  {
    title: "Legal Search",
    description:
      "Find legal resources and information related to your requirements.",
    icon: Search,
    category: "Search Tool",
  },
];

export default function UtilitiesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold text-gray-900">
          Useful Utilities
        </h1>

        <p className="mx-auto max-w-2xl text-gray-500">
          Explore helpful tools and utilities designed to make
          your legal journey easier.
        </p>
      </div>

      {/* Utilities Cards */}
      <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {utilities.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                <Icon size={28} className="text-blue-600" />
              </div>

              {/* Category */}
              <span className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                {item.category}
              </span>

              {/* Title */}
              <h2 className="mb-3 text-xl font-bold text-gray-900">
                {item.title}
              </h2>

              {/* Description */}
              <p className="mb-6 text-sm leading-6 text-gray-500">
                {item.description}
              </p>

              {/* Button */}
              <button
                type="button"
                className="flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Explore Tool
                <ArrowRight size={17} />
              </button>

            </div>
          );
        })}

      </div>

      {/* Bottom Section */}
      <div className="mx-auto mt-14 max-w-4xl rounded-xl bg-[#245bd7] px-6 py-10 text-center text-white">

        <h2 className="mb-3 text-2xl font-bold">
          Need Legal Assistance?
        </h2>

        <p className="mb-6 text-blue-100">
          Our legal professionals are ready to guide you
          through your legal requirements.
        </p>

        <a
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 font-semibold text-[#245bd7] transition hover:bg-gray-100"
        >
          Contact Us
          <ArrowRight size={18} />
        </a>

      </div>

    </main>
  );
}
