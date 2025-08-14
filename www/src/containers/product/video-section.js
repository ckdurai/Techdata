import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import Image from "next/image";

const VideoSection = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 lg:mb-20 mb-12'>

          <h2 className="lg:text-4xl text-2xl text-[#035758] font-semibold text-center">Trimble SketchUp</h2>
          <h3 className="lg:text-2xl text-xl lg:mt-3 mt-1 font-semibold text-[#08BED5] text-center">The Simplest Way to Design in 3D</h3>
          <p className="text-center mt-5 text-light text-md lg:w-[75%] m-auto">SketchUp by Trimble is more than a 3D modeling tool - it’s a design ecosystem built for clarity, speed, and precision. Whether you are designing interiors, structures, or entire urban environments, SketchUp helps you move from idea to build-ready output - fast. Trimble SketchUp isn’t just a piece of software; it’s a gateway to a world of limitless possibilities.</p>


          <Image className="m-auto mt-10" src="/assets/images/product/video-thumb.png" alt="Video Section" width={800} height={500} />


        </div>


    </>
  );
};

export default VideoSection;