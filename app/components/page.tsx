
import {
  MousePointerClick,
  CreditCard,
  Bell,
  BadgeCheck,
  User,
  Mail,
  Phone,
  ShieldCheck,
  Scale,
  FileText,
} from "lucide-react";

const components = [
  {
    title: "Buttons",
    description: "Reusable buttons for navigation, actions and form submissions.",
    icon: MousePointerClick,
    label: "Primary Button",
  },
  {
    title: "Cards",
    description: "Display legal services, lawyer profiles and other information.",
    icon: CreditCard,
    label: "View Cards",
  },
  {
    title: "Notifications",
    description: "Show important updates, messages and notifications.",
    icon: Bell,
    label: "View Alerts",
  },
  {
    title: "Badges",
    description: "Highlight case status, verification and important labels.",
    icon: BadgeCheck,
    label: "Verified",
  },
  {
    title: "Profile",
    description: "Display user names, profile information and account details.",
    icon: User,
    label: "View Profile",
  },
  {
    title: "Contact Elements",
    description: "Display email addresses and phone contact information.",
    icon: Mail,
    label: "Contact",
  },
  {
    title: "Phone Elements",
    description: "Provide clickable phone numbers for quick communication.",
    icon: Phone,
    label: "Call Now",
  },
  {
    title: "Security Elements",
    description: "Display security information and privacy-related content.",
    icon: ShieldCheck,
    label: "Secure",
  },
  {
    title: "Legal Elements",
    description: "Display legal information and law-related content.",
    icon: Scale,
    label: "Legal Services",
  },
  {
    title: "Documents",
    description: "Display legal documents, files and downloadable resources.",
    icon: FileText,
    label: "View Documents",
  },
];

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold text-gray-900">
          UI Components
        </h1>

        <p className="mx-auto max-w-2xl text-gray-500">
          Explore our collection of reusable UI components
          designed for a professional law firm website.
        </p>
      </div>

      {/* Components Grid */}
      <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {components.map((item) => {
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

              {/* Title */}
              <h2 className="mb-3 text-xl font-bold text-gray-900">
                {item.title}
              </h2>

              {/* Description */}
              <p className="mb-6 text-sm leading-6 text-gray-500">
                {item.description}
              </p>

              {/* Preview Button */}
              <button
                type="button"
                className="rounded-lg bg-[#245bd7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {item.label}
              </button>

            </div>
          );
        })}

      </div>

      {/* Bottom Section */}
      <div className="mx-auto mt-14 max-w-4xl rounded-xl bg-white p-8 text-center shadow-sm">
        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          Reusable Components
        </h2>

        <p className="text-gray-500">
          Build consistent and professional interfaces using
          reusable components throughout your website.
        </p>
      </div>

    </main>
  );
}
