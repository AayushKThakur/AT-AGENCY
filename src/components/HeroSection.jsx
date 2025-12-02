import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
        AT-Agency builds
        <span className="bg-linear-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
          {" "}
          AI-powered Web Applications
        </span>
        {" "}
        for founders
      </h1>
      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
        Transform your vision into reality with our AI-first web development approach.
        We build modern, scalable web applications and landing pages that drive results.
        From concept to deployment, we leverage cutting-edge AI tools to accelerate your success.
      </p>
      <div className="flex justify-center my-10">
        <a
          href="#"
          className="bg-linear-to-r from-orange-500 to-orange-800 py-3 px-4 mx-3 rounded-md"
        >
          Schedule a Consultation
        </a>
        <a href="#" className="py-3 px-4 mx-3 rounded-md border">
          View Our Work
        </a>
      </div>
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl mx-auto px-4">
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-full border border-orange-700 shadow-sm shadow-orange-400"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video.
        </video>

        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-full border border-orange-700 shadow-sm shadow-orange-400"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video.
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
