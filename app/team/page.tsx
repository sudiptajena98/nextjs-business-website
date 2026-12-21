
import { Mail, Phone, User } from "lucide-react";

const teamMembers = [
  {
    name: "John Smith",
    role: "Senior Advocate",
    email: "john@lawfirm.com",
    phone: "+91 9876543210",
    description: "Specialist in corporate law and legal consultation.",
  },
  {
    name: "Sarah Johnson",
    role: "Family Lawyer",
    email: "sarah@lawfirm.com",
    phone: "+91 9876543211",
    description: "Experienced in family law and property disputes.",
  },
  {
    name: "Michael Brown",
    role: "Criminal Lawyer",
    email: "michael@lawfirm.com",
    phone: "+91 9876543212",
    description: "Specialist in criminal defence and legal representation.",
  },
  {
    name: "David Wilson",
    role: "Legal Advisor",
    email: "david@lawfirm.com",
    phone: "+91 9876543213",
    description: "Provides legal advice and documentation services.",
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold text-gray-900">
          Meet Our Legal Team
        </h1>
        <p className="text-gray-500">
          Experienced professionals dedicated to protecting your rights.
        </p>
      </div>

      {/* Team Members */}
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {teamMembers.map((member) => (
          <div
            key={member.email}
            className="rounded-xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >

            {/* Profile Icon */}
            <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <User size={45} className="text-blue-600" />
            </div>

            {/* Member Details */}
            <h2 className="mb-2 text-xl font-bold text-gray-900">
              {member.name}
            </h2>

            <p className="mb-3 font-semibold text-blue-600">
              {member.role}
            </p>

            <p className="mb-5 text-sm leading-6 text-gray-500">
              {member.description}
            </p>

            {/* Email */}
            <div className="mb-3 flex items-center justify-center gap-2 text-sm text-gray-600">
              <Mail size={16} />
              <a href={`mailto:${member.email}`}>
                {member.email}
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Phone size={16} />
              <a href={`tel:${member.phone}`}>
                {member.phone}
              </a>
            </div>

          </div>
        ))}

      </div>
    </main>
  );
}
