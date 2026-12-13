import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function ServicesList() {
  const lottieWrapperClasses =
    "w-17 md:w-24 lg:w-32 h-auto mx-3 lg:mx-4 rounded-lg lg:rounded-2xl border border-bluebell-500 transition-all ease-in duration-300";
  const lottieClasses = "overflow-hidden rounded-2xl";
  const serviceClasses = "flex items-center";
  const serviceTextClasses =
    "text-2xl md:text-4xl lg:text-6xl transition-all ease-in duration-300";

  return (
    <section className="flex flex-col gap-6 md:gap-10 lg:gap-14 items-center px-6 md:px-10 lg:px-16 mt-40 transition-all ease-in duration-300">
      <h2 className="text-xl text-white-500/60">Skills &amp; services</h2>
      {/* UI/UX */}
      <div className={serviceClasses}>
        <p className={serviceTextClasses}>UI</p>
        <div className={lottieWrapperClasses}>
          <DotLottieReact
            src="/lottie/04-UI_UX.json"
            autoplay
            loop
            width="1280"
            height="800"
            className={lottieClasses}
          />
        </div>
        <p className={serviceTextClasses}>UX</p>
      </div>
      {/* Graphic Design */}
      <div className={serviceClasses}>
        <p className={serviceTextClasses}>Graphic</p>
        <div className={lottieWrapperClasses}>
          <DotLottieReact
            src="/lottie/01-Graphic design.json"
            autoplay
            loop
            width="1280"
            height="800"
            className={lottieClasses}
          />
        </div>
        <p className={serviceTextClasses}>design</p>
      </div>
      {/* Motion graphics */}
      <div className={serviceClasses}>
        <p className={serviceTextClasses}>Motion</p>
        <div className={lottieWrapperClasses}>
          <DotLottieReact
            src="/lottie/02-Motion design.json"
            autoplay
            loop
            width="1280"
            height="800"
            className={lottieClasses}
          />
        </div>
        <p className={serviceTextClasses}>graphics</p>
      </div>
      {/* Brand identity */}
      <div className={serviceClasses}>
        <p className={serviceTextClasses}>Brand</p>
        <div className={lottieWrapperClasses}>
          <DotLottieReact
            src="/lottie/03-Brand identity.json"
            autoplay
            loop
            width="1280"
            height="800"
            className={lottieClasses}
          />
        </div>
        <p className={serviceTextClasses}>identity</p>
      </div>
      {/* Web Development */}
      <div className={serviceClasses}>
        <p className={serviceTextClasses}>Web</p>
        <div className={lottieWrapperClasses}>
          <DotLottieReact
            src="/lottie/05-Web design.json"
            autoplay
            loop
            width="1280"
            height="800"
            className={lottieClasses}
          />
        </div>
        <p className={serviceTextClasses}>development</p>
      </div>
    </section>
  );
}
