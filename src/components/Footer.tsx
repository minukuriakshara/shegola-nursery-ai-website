import { BUSINESS } from '../data/nurseryData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#14532D] text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl font-bold">{BUSINESS.name}</p>
          <p className="mt-1 text-sm text-[#D9ECDE]">
            {BUSINESS.locationsShort}, Telangana
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#E7F3EA]">
          <a href="#products" className="hover:text-white hover:underline">
            Products
          </a>
          <a href="#about" className="hover:text-white hover:underline">
            About Us
          </a>
          <a href="#growing-guide" className="hover:text-white hover:underline">
            Growing Guide
          </a>
          <a href="#delivery" className="hover:text-white hover:underline">
            Delivery
          </a>
          <a href="#contact" className="hover:text-white hover:underline">
            Contact
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#D9ECDE]">
          <p>© {year} {BUSINESS.name}. All rights reserved.</p>
          <p className="tabular-nums">
            {BUSINESS.phoneDisplay} · {BUSINESS.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
