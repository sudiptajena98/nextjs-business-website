
import { Star, Quote, User } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Business Owner",
    message:
      "The legal team provided excellent guidance for my business. They handled my case professionally and kept me informed throughout the process.",
    rating: 5,
  },
  {
    name: "Priya Das",
    role: "Private Client",
    message:
      "I received outstanding support during my property dispute. The lawyers were knowledgeable, friendly, and very helpful.",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    role: "Entrepreneur",
    message:
      "Very professional legal services. They explained every step clearly and helped me understand my legal rights.",
    rating: 4,
  },
  {
    name: "Sneha Patel",
    role: "Private Client",
    message:
      "I am very satisfied with their services. The team was responsive and handled my legal documentation carefully.",
    rating: 5,
  },
  {
    name: "Rakesh Mishra",
    role: "Business Owner",
    message:
      "Their advice helped me make the right legal decisions. I highly appreciate their dedication and support.",
    rating: 5,
  },
  {
    name: "Anjali Singh",
    role: "Private Client",
    message:
      "A reliable and supportive legal team. They listened to my concerns and guided me through the entire process.",
    rating: 5,
  },
];

export default function TestimonialPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-16">

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold text-gray-900">
          Client Testimonials
        </h1>

        <p className="mx-auto max-w-2xl text-gray-500">
          Read what our clients say about their experience with our
          legal team and professional services.
        </p>
      </div>

      {/* Testimonials */}
      <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-3">

        {testimonials.map((item) => (
          <div
            key={item.name}
            className="rounded-xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >

            {/* Quote Icon */}
            <Quote
              size={35}
              className="mb-5 text-blue-600"
            />

            {/* Rating */}
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  className={
                    index < item.rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>

            {/* Message */}
            <p className="mb-6 text-sm leading-7 text-gray-600">
              "{item.message}"
            </p>

            {/* Client Details */}
            <div className="flex items-center gap-3 border-t border-gray-100 pt-5">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <User size={25} className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>

            </div>

          </div>
        ))}

      </div>

      {/* Bottom Section */}
      <div className="mx-auto mt-14 max-w-3xl rounded-xl bg-[#245bd7] px-6 py-10 text-center text-white">
        <h2 className="mb-3 text-2xl font-bold">
          Need Legal Assistance?
        </h2>

        <p className="mb-6 text-blue-100">
          Our legal team is ready to help you with your legal concerns.
        </p>

        <a
          href="/contact"
          className="inline-block rounded-lg bg-white px-7 py-3 font-semibold text-[#245bd7] transition hover:bg-gray-100"
        >
          Contact Us
        </a>
      </div>

    </main>
  );
}
