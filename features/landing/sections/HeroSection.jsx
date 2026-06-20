import Link from "next/link";
import Image from "next/image";
import heroImg from "@/assets/images/hero-img.png";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="hero-bg relative flex items-center overflow-hidden w-full max-w-[1440px] mx-auto pt-24 lg:pt-0"
    >
      {/* 
        Strict Figma constraints for Desktop:
        width: 1440px (max-w above)
        height: 664px
      */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 1024px) {
          #home { height: 664px; min-height: 664px; }
        }
      `}} />

      {/* Background glow blobs */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full px-6 md:px-16 lg:px-20 flex flex-col lg:flex-row items-center justify-between h-full">

        {/* Left Content */}
        <div className="fade-in-up flex-shrink-0 w-full lg:w-[60%] lg:max-w-[640px] text-left z-20 flex flex-col justify-center lg:h-[664px]">

          {/* Badge */}
          <div className="inline-flex items-center bg-transparent border border-black rounded-full px-4 py-1.5 mb-6 w-fit">
            <span className="text-[11px] sm:text-[13px] font-medium text-black">
              No.1 Digital Marketing Association Based in Delhi
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[40px] sm:text-[46px] lg:text-[52px] font-extrabold leading-[1.12] mb-5 text-[#111111] tracking-tight">
            The Digital Marketing<br className="hidden sm:block" />
            Agency That Delivers<br className="hidden sm:block" />
            Higher ROI
          </h1>

          {/* Subtext */}
          <p className="text-[#111111] font-normal text-[14px] sm:text-[15px] leading-[1.6] mb-9 max-w-[420px]">
            Choose success with our digital marketing agency, dedicated to
            delivering higher ROI that propels your business to new heights.
          </p>

          {/* App Store Buttons */}
          <div className="flex flex-wrap items-center justify-start gap-4">
            <Link
              href="#"
              id="app-store-btn"
              className="flex items-center gap-3 bg-white text-black px-5 py-3 rounded-full hover:bg-gray-50 transition-all shadow-md"
            >
              <svg className="w-6 h-6 text-black flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-[9px] text-gray-500 leading-none mb-0.5">Download on the</span>
                <span className="text-[14px] font-bold leading-none">App Store</span>
              </div>
            </Link>

            <Link
              href="#"
              id="google-play-btn"
              className="flex items-center gap-3 bg-white text-black px-5 py-3 rounded-full hover:bg-gray-50 transition-all shadow-md"
            >
              <svg className="w-6 h-6 text-black flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.37.2.8.22 1.21.03l12.72-7.34L13.6 12l-10.42 11.76zm16.7-9.66L16.5 12l3.37-2.1L23 12l-3.12 2.1zM3.16.25C2.76.44 2.5.83 2.5 1.33v21.34c0 .5.26.89.66 1.08L14.4 12 3.16.25zm10.44 11.75l3.51-3.96-12.74-7.35 9.23 11.31z" />
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-[9px] text-gray-500 uppercase tracking-wide leading-none mb-0.5">Get it on</span>
                <span className="text-[14px] font-bold leading-none">Google Play</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Right: Phone */}
        <div className="relative w-full lg:flex-1 flex items-center justify-center mt-12 lg:mt-0 lg:h-[664px]">
          {/* 
            Phone is placed in the center of the right half.
            It shifts down on desktop using margin-top so its bottom is clipped by the overflow-hidden section container.
          */}
          <div
            className="relative flex-shrink-0 transform scale-75 sm:scale-90 lg:scale-100"
            style={{ width: "420px", height: "720px", marginTop: "120px" }}
          >
            <Image
              src={heroImg}
              alt="BilioBite App - Coming Soon"
              fill
              className="object-contain"
              style={{ filter: "blur(2.5px)" }}
              priority
            />

            {/* COMING SOON! Speech Bubble Badge Overlay */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ marginTop: "-80px" }}>
              <div className="relative flex items-center justify-center">

                {/* Spiky lines */}
                {[15, 60, 105, 150, 195, 240, 285, 330].map((deg) => (
                  <div
                    key={deg}
                    style={{
                      position: "absolute",
                      width: "5px",
                      height: "18px",
                      backgroundColor: "#c11717",
                      borderRadius: "3px",
                      top: "50%",
                      left: "50%",
                      marginTop: "-9px",
                      marginLeft: "-2.5px",
                      transform: `rotate(${deg}deg) translateY(-108px)`,
                      transformOrigin: "center bottom",
                    }}
                  />
                ))}

                {/* Speech bubble box */}
                <div
                  style={{
                    position: "relative",
                    backgroundColor: "#cc1111",
                    borderRadius: "24px",
                    width: "185px",
                    height: "140px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
                    paddingBottom: "10px",
                    transform: "rotate(-3deg)",
                  }}
                >
                  <span style={{ color: "white", fontWeight: 900, fontSize: "32px", lineHeight: 1.1, fontStyle: "italic", fontFamily: "Arial Black, Impact, sans-serif", display: "block", textAlign: "center", letterSpacing: "-1px" }}>
                    COMING
                  </span>
                  <span style={{ color: "white", fontWeight: 900, fontSize: "32px", lineHeight: 1.1, fontStyle: "italic", fontFamily: "Arial Black, Impact, sans-serif", display: "block", textAlign: "center", letterSpacing: "-1px" }}>
                    SOON!
                  </span>

                  {/* Speech bubble tail */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-22px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 0,
                      height: 0,
                      borderLeft: "16px solid transparent",
                      borderRight: "16px solid transparent",
                      borderTop: "24px solid #cc1111",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
