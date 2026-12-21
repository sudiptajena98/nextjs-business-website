
import Link from "next/link";
import {
  BookOpen,
  FileText,
  ShieldCheck,
  HelpCircle,
  Scale,
  Download,
  ArrowRight,
} from "lucide-react";

const documents = [
  {
    title: "Getting Started",
    description:
      "Learn about our law firm, services, and how to get started with legal assistance.",
    icon: BookOpen,
    category: "User Guide",
  },
  {
    title: "Legal Services Guide",
    description:
      "Understand our legal services, consultation process, and available support.",
    icon: Scale,
    category: "Legal Guide",
  },
  {
    title: "Privacy Policy",
    description:
      "Learn how we collect, use, and protect your personal information.",
    icon: ShieldCheck,
    category: "Policy",
  },
  {
    title: "Terms and Conditions",
    description:
      "Read the terms and conditions for using our website and services.",
    icon: FileText,
    category: "Legal Document",
  },
  {
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about our legal services.",
    icon: HelpCircle,
    category: "Help Center",
  },
  {
    title: "Contact Information",
    description:
      "Find our contact details for legal inquiries and assistance.",
    icon: FileText,
    category: "Information",
  },
];

export default function DocumentationPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold text-gray-900">
          Documentation
        </h1>

        <p className="mx-auto max-w-2xl text-gray-500">
          Find helpful guides, legal documents, policies,
          and information about our law firm.
        </p>
      </div>

      {/* Documentation Cards */}
      <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {documents.map((item) => {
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

              {/* Link */}
              <Link
                href="/contact"
                className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
              >
                Learn More
                <ArrowRight size={17} />
              </Link>

            </div>
          );
        })}

      </div>

      {/* Help Section */}
      <div className="mx-auto mt-14 max-w-4xl rounded-xl bg-[#245bd7] px-6 py-10 text-center text-white">

        <h2 className="mb-3 text-2xl font-bold">
          Need More Information?
        </h2>

        <p className="mb-6 text-blue-100">
          Contact our legal team if you need additional
          information or assistance.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3 font-semibold text-[#245bd7] transition hover:bg-gray-100"
        >
          Contact Us
          <ArrowRight size={18} />
        </Link>

      </div>

    </main>
  );
}
