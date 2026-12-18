
const services = [
  {
    icon: "🏆",
    title: "Proven Track Record",
    description:
      "We offer the best service to our clients. We are driven to get the best results for our clients.",
  },
  {
    icon: "📄",
    title: "No Fees Unless We Win",
    description:
      "Our firm never charges upfront fees. We handle personal injury cases on a contingency fee basis.",
  },
  {
    icon: "👨‍⚖️",
    title: "Multilingual Staff",
    description:
      "Our friendly and multilingual team helps clients communicate effectively.",
  },
  {
    icon: "⏰",
    title: "Available 24/7",
    description:
      "We are available around the clock when you need legal assistance.",
  },
  {
    icon: "🏅",
    title: "60 Years of Collective Experience",
    description:
      "Our experienced legal team works hard to achieve the best results.",
  },
  {
    icon: "💼",
    title: "Experienced Trial Attorneys",
    description:
      "Our attorneys have the knowledge and experience to handle challenging cases.",
  },
];

export default function Services() {
  return (
    <section
      className="mx-auto my-20 max-w-[1100px] px-5 py-10"
      id="services"
    >
      <h2 className="mb-20 text-center text-3xl font-normal md:text-4xl">
        What We Offer{" "}
        <strong className="text-[#245bd7]">
          Our Clients
        </strong>
      </h2>

      <div className="grid grid-cols-1 gap-x-20 gap-y-[55px] md:grid-cols-2">
        {services.map((service, index) => (
          <div key={index} className="flex gap-5">
            <div className="grid h-[65px] min-w-[65px] place-items-center rounded-full bg-[#f0f3fa] text-[28px]">
              {service.icon}
            </div>

            <div>
              <h3 className="mb-3 text-[19px] font-semibold">
                {service.title}
              </h3>

              <p className="mb-3 leading-[1.7] text-[#888]">
                {service.description}
              </p>

              <a
                href="#practice"
                className="text-[#00b99b] no-underline hover:underline"
              >
                Explore now ›
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
