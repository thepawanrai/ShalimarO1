import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#010101] text-white border-t border-[#BB9632]/25">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-10 py-10 lg:py-12 space-y-3.5 text-xs sm:text-[13px] leading-relaxed text-white/80 text-center">
        <p>
          <strong className="font-semibold text-[#BB9632]">Disclaimer :</strong>{' '}
          The information provided on this website is intended exclusively for informational purposes and should not be construed as an offer of services. The pricing information presented on this website is subject to alteration without advance notification, and the assurance of property availability cannot be guaranteed. The images showcased on this website are for representational purposes only and may not accurately reflect the actual properties.
        </p>

        <p className="text-white/90">
          This website is managed by an authorized channel partner (GreenNest Realtors) developed by Realty Experts.
        </p>

        <p className="font-semibold text-[#E5DEC9]">
          Authorized Channel Partner: UPRERAAGT000017/07/2025
        </p>

        <p className="text-white/75">
          We may share your contact details with the Real Estate Regulatory Authority (RERA) registered developers/advisors for subsequent communication and processing regarding your enquiry for Shalimar One World.
        </p>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#FAF8F3] border-t border-[#E5DEC9] py-6 px-4 text-center">
        <Link
          to="/privacy-policy"
          className="inline-block text-xs sm:text-sm font-semibold text-[#0B5563] hover:text-[#9E7D24] transition-colors"
        >
          Privacy Policy
        </Link>
        <p className="mt-2.5 text-xs text-[#2C2E35]/80">
          &copy; 2026 All rights reserved.
        </p>
      </div>
    </footer>
  );
}
