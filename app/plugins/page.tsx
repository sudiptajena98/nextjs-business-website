
import {
  Puzzle,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  Mail,
  Calendar,
  ArrowRight,
} from "lucide-react";

const plugins = [
  {
    name: "Payment Integration",
    category: "Finance",
    description:
      "Manage online payments and transactions securely through payment gateway integration.",
    icon: CreditCard,
  },
  {
    name: "Security Plugin",
    category: "Security",
    description:
      "Protect your website and user information with additional security features.",
    icon: ShieldCheck,
  },
  {
    name: "Live Chat",
    category: "Communication",
    description:
      "Allow visitors to communicate with your team through a live chat feature.",
    icon: MessageCircle,
  },
  {
    name: "Email Notifications",
    category: "Communication",
    description:
      "Send important updates, alerts, and notifications directly to users through email.",
    icon: Mail,
  },
  {
    name: "Appointment Booking",
    category: "Management",
    description:
      "Let clients schedule appointments and manage their consultation bookings.",
    icon: Calendar,
  },
  {
    name: "Custom Plugins",
    category: "Extensions",
    description:
      "Extend website functionality by adding custom features and integrations.",
    icon: Puzzle,
  },
];

export default function PluginsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#245bd7]">
            Extensions & Integrations
          </p>

          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Website Plugins
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-gray-500">
            Explore useful plugins that help improve website functionality,
            security, communication, and productivity.
          </p>
        </div>

        {/* Plugin Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {plugins.map((plugin) => {
            const Icon = plugin.icon;

            return (
              <div
                key={plugin.name}
                className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-blue-50 text-[#245bd7]">
                  <Icon size={28} />
                </div>

                <span className="mb-3 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                  {plugin.category}
                </span>

                <h2 className="mb-3 text-xl font-semibold text-gray-900">
                  {plugin.name}
                </h2>

                <p className="mb-6 text-sm leading-6 text-gray-500">
                  {plugin.description}
                </p>

                <button
                  type="button"
                  className="flex items-center gap-2 text-sm font-semibold text-[#245bd7] transition hover:gap-3"
                >
                  Learn More
                  <ArrowRight size={17} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="mt-14 rounded-xl bg-[#245bd7] px-6 py-10 text-center text-white">
          <h2 className="mb-3 text-2xl font-bold">
            Need a Custom Plugin?
          </h2>

          <p className="mb-6 text-sm text-blue-100">
            Contact our team to discuss additional features and integrations
            for your website.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#245bd7] transition hover:bg-gray-100"
          >
            Contact Us
            <ArrowRight size={17} />
          </a>
        </div>

      </div>
    </main>
  );
}
