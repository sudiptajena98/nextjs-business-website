
"use client"
export default function Footer() {
  return (
    <footer
      className="mx-auto mt-[100px] w-full max-w-[1200px] bg-white px-5 pt-20 pb-[30px]"
      id="footer"
    >
    
      <div className="grid grid-cols-1 gap-[35px] pb-20 sm:grid-cols-2 md:grid-cols-4 md:gap-[45px]">

        <div>
          <h3 className="mb-[25px] text-xl text-[#00b99b]">About</h3>
          {["About", "Service", "Careers", "Gallery"].map((item) => (
            <a key={item} href="#home" className="mb-[18px] block text-[15px] text-[#85888e] no-underline hover:text-[#245bd7]">
              {item}
            </a>
          ))}
        </div>

        <div>
          <h3 className="mb-[25px] text-xl text-[#00b99b]">Account</h3>
          {["Account", "My Task", "Projects", "Services"].map((item) => (
            <a key={item} href="#services" className="mb-[18px] block text-[15px] text-[#85888e] no-underline hover:text-[#245bd7]">
              {item}
            </a>
          ))}
        </div>

        <div>
          <h3 className="mb-[25px] text-xl text-[#00b99b]">Resources</h3>
          {["Help", "Terms", "Privacy", "Recognition"].map((item) => (
            <a key={item} href="#footer" className="mb-[18px] block text-[15px] text-[#85888e] no-underline hover:text-[#245bd7]">
              {item}
            </a>
          ))}
        </div>

        <div>
          <h2 className="mb-[15px] text-[27px] leading-[1.4] text-[#333]">
            Get latest news
            <br />
            in your box!
          </h2>

          <p className="mb-5 text-sm text-[#85888e]">
            Get Special Offers & Deals.
            We Never Spam.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Your Email"
              required
              className="min-w-0 flex-1 border border-[#ddd] p-[15px] outline-none"
            />

            <button
              type="submit"
              className="cursor-pointer bg-[#00bfa5] px-5 py-[15px] text-white hover:bg-[#009e89]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-[#eee] py-[30px] text-center">
        <div className="text-[32px] font-bold text-[#245bd7]">
          raven<span className="border-b-[3px] border-[#00c5a5] text-xl">PRO</span>
        </div>

        <p className="mt-3 text-sm text-[#85888e]">
          Made With 💚 By netsqure
        </p>
      </div>
    </footer>
  );
}
