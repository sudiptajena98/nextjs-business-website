
const areas = [
  {
    title: "Personal Injury",
    description:
      "We help injury victims recover compensation for their injuries.",
  },
  {
    title: "Criminal Defense",
    description:
      "We protect the legal rights of people accused of crimes.",
  },
  {
    title: "Civil Litigation",
    description:
      "We handle legal disputes, lawsuits and contract matters.",
  },
  {
    title: "Family Law",
    description:
      "We help with divorce, child custody and family legal matters.",
  },
];

export default function PracticeAreas() {
  return (
    <section
      className="mx-auto my-[100px] grid max-w-[1200px] grid-cols-1 items-start gap-20 px-5 py-[30px] md:grid-cols-2"
      id="practice"
    >
      <div className="border-t-[6px] border-[#00b99b] p-[30px] shadow-[0_5px_35px_rgba(0,0,0,0.05)]">
        {areas.map((area, index) => (
          <div key={index} className="mb-10 flex gap-5">
            <span className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-full border border-[#245bd7] text-[#245bd7]">
              {index + 1}
            </span>

            <div>
              <h3 className="mb-2.5 font-semibold text-[#245bd7]">
                {area.title}
              </h3>

              <p className="leading-[1.7] text-[#888]">
                {area.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <span className="mb-5 inline-block rounded-full bg-[#edf2ff] px-[25px] py-2.5 text-[#245bd7]">
          Practice areas
        </span>

        <h2 className="mb-[30px] text-[30px] leading-[1.4] md:text-[34px]">
          Our Lawyers Offer
          <strong className="text-[#245bd7]">
            {" "}Top-Tier, Full-Service Counseling
          </strong>
          Across Many Core Fields.
        </h2>

        <p className="mb-5 leading-[1.7] text-[#888]">
          When complex legal disputes arise, our attorney
          team protects the interests that are most important
          to our clients.
        </p>

        <p className="mb-5 leading-[1.7] text-[#888]">
          Our lawyers have the knowledge and experience
          necessary to handle challenging cases.
        </p>

        <img
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900"
          alt="Law firm office"
          className="mt-[30px] h-[350px] w-full rounded-[40%_35%_40%_35%] object-cover"
        />
      </div>
    </section>
  );
}
