import { features } from "../data";

const FeatureSection = () => {
  return (
    <div className="relative mt-20 border-b border-neutral-800 min-h-[800px]">
      <div className="text-center">
        <span className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
          Feature
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
          AI-Powered{" "}
          <span className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            Web Development
          </span>
          {" "}
          Services
        </h2>
      </div>

      <div className="flex flex-wrap mt-10 lg:mt-20">
        {features.map((feature, index) => {
          const Icon = feature.icon; // Convert stored icon reference into component

          return (
            <div key={index} className="w-full sm:w-1/2 lg:w-1/3">
              <div className="flex">
                {/* Icon container */}
                <div className="flex mx-6 h-10 w-10 p-2 bg-neutral-900 text-orange-700 justify-center items-center rounded-full">
                  <Icon className="w-6 h-6" /> {/* Render the icon component */}
                </div>

                {/* Text content */}
                <div>
                  <h5 className="mt-1 mb-6 text-xl">{feature.text}</h5>
                  <p className="text-md p-2 mb-20 text-neutral-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeatureSection;
