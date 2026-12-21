
import Link from "next/link";
import {
  Scale,
  BriefcaseBusiness,
  Users,
  FileText,
  Home,
  ShieldCheck,
} from "lucide-react";

const pages = [
  {
    title: "Home",
    description: "Explore our law firm and discover how we can help you.",
    icon: Home,
    link: "/",
  },
  {
    title: "Our Team",
    description: "Meet our experienced lawyers and legal professionals.",
    icon: Users,
    link: "/team",
  },
  {
    title: "Legal Services",
    description: "Discover the legal services and solutions we provide.",
    icon: BriefcaseBusiness,
    link: "/services",
  },
  {
    title: "Legal Consultation",
    description: "Get professional guidance for your legal concerns.",
    icon: Scale,
    link: "/contact",
  },
  {
    title: "Legal Resources",
    description: "Explore useful legal information and documentation.",
    icon: FileText,
    link: "/documentation",
  },
  {
    title: "Privacy & Security",
    description: "Learn how we protect your personal information.",
    icon: ShieldCheck,
    link: "/privacy",
  },
];

export default function PagesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold text-gray-900">
          Explore Our Pages
        </h1>

        <p className="text-gray-500">
          Find everything you need to know about our law firm.
        </p>
      </div>

      {/* Pages Cards */}
      <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {pages.map((page) => {
          const Icon = page.icon;

          return (
            <div
              key={page.title}
              className="rounded-xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50">
                <Icon size={30} className="text-blue-600" />
              </div>

              {/* Content */}
              <h2 className="mb-3 text-xl font-bold text-gray-900">
                {page.title}
              </h2>

              <p className="mb-6 text-sm leading-6 text-gray-500">
                {page.description}
              </p>

              {/* Link */}
              <Link
                href={page.link}
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                Explore Page →
              </Link>
            </div>
          );
        })}

      </div>
    </main>
  );
}
