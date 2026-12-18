
export default function Hero() {
  return (
    <section
      className="mx-auto grid min-h-[600px] max-w-[1200px] grid-cols-1 items-center gap-[50px] px-5 py-[60px] md:grid-cols-2"
      id="home"
    >
      <div>
        <h1 className="mb-[25px] text-[45px] text-[#245bd7] md:text-[65px]">
          Ranked <span className="font-bold">#1</span>
        </h1>

        <h2 className="mb-5 text-[27px] leading-[1.4] font-normal text-[#555] md:text-[35px]">
          World Class Law Firm In
          <br />
          <strong className="text-[#245bd7]">
            Los Angeles & NYC.
          </strong>
        </h2>

        <p className="max-w-[450px] text-base leading-[1.8] text-[#888]">
          At a large firm, it is all too easy to feel lost.
          At Raven Pro, we promise to listen to your concerns
          and ideas.
        </p>

        <div className="mt-[30px] flex items-center gap-[25px]">
          <a
            href="#practice"
            className="rounded-[5px] bg-[#edf2ff] px-[25px] py-[17px] text-[#245bd7] no-underline"
          >
            Recent Cases
          </a>

          <a
            href="#services"
            className="text-[#245bd7] no-underline"
          >
            ▶ Documentary
          </a>
        </div>
      </div>

      <div>
        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
          alt="Lawyers working together"
          className="h-[300px] w-full rounded-[40%_50%_35%_45%] object-cover md:h-[450px]"
        />
      </div>
    </section>
  );
}
