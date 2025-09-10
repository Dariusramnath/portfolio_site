import { Button } from "@/components/ui/button";

import { FiDownload } from "react-icons/fi";

//components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Journey from "@/components/Journey";

const Homepage = () => {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-10">
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Software Developer</span>
            <h1>
              Hello I'm <br />{" "}
              <span className="text-accent">Christopher Ramnath</span>{" "}
            </h1>
            <p className="max-w-[500px] mt-4 mb-9 text-white/80">
              I have 2 years of experience working in fullstack web development
              and I'm constantly looking for opportunities to learn and grow
            </p>

            <div className="flex flex-col xl:flex-row items-center gap-8">
              <Button
                variant="outline"
                size="lg"
                className="uppercase flex items-center gap-2"
              >
                <span>Download CV</span>
                <FiDownload className="text-xl" />
              </Button>

              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-hover hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>

          <div className="order-1 xl:order-none mb-8 x:mb-0">
            <Photo />
          </div>
        </div>
        <div><Journey /></div>
      </div>
    </section>
  );
};

export default Homepage;
