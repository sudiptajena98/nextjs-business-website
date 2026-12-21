
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex min-h-[140px] w-full flex-col items-center justify-center gap-[30px] bg-white px-5 py-5 sticky top-0 z-50">

      <div className="text-[32px] font-bold text-[#245bd7]">
        raven
        <span className="border-b-[3px] border-[#00c5a5] text-xl">
          PRO
        </span>
      </div>

      <nav className="flex flex-wrap items-center justify-center gap-[25px]">
        {[
          "Home",
          "Pages",
          "Team",
          "Testimonial",
          "Components",
          "Documentation",
          "Utilities",
          "Plugins",
        ].map((item) => (
          <a
            key={item}
             href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="flex items-center gap-2 text-[15px] text-[#666666] no-underline transition-colors hover:text-[#245bd7]"
          >
            {item}
            <ChevronDown size={16} />
          </a>
        ))}

        {/* Contact Us Button */}
        <Link
          href="/contact"
          className="rounded-lg bg-[#245bd7] px-6 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1948b0]"
        >
          Contact Us
        </Link>

      </nav>
    </header>
  );
}
