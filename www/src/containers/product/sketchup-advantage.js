import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import Image from "next/image";

const SketchupAdvantage = () => {

  return (
    <>
        <div className="bg-[#DFFBFF] lg:py-16 py-10 lg:px-0 px-6">

        <div className='max-w-7xl m-auto'>

          <h2 className="lg:text-4xl text-2xl text-[#035758] font-semibold text-center">The SketchUp Advantage</h2>
          <h3 className="lg:text-2xl text-xl lg:mt-3 mt-1 font-semibold text-[#08BED5] text-center">Top Features</h3>

          <div className="grid lg:grid-cols-3 grid-cols-1 gap-5 mt-10 lg:space-y-10 space-y-5">

            {/* 01 */}
            <div className="">
              <Image className="m-auto" src="/assets/images/product/icons/icon01.png" alt="Advantage" width={100} height={500} />
              <p className="text-[#035758] text-lg lg:w-[60%] w-[60%] leading-5 text-center m-auto">Intuitive modeling for beginners & experts</p>
            </div>

            {/* 02 */}
            <div className="">
              <Image className="m-auto" src="/assets/images/product/icons/icon02.png" alt="Advantage" width={100} height={500} />
              <p className="text-[#035758] text-lg lg:w-[60%] w-[60%] leading-5 text-center m-auto">Cloud-based collaboration with Trimble Connect</p>
            </div>

            {/* 03 */}
            <div className="">
              <Image className="m-auto" src="/assets/images/product/icons/icon03.png" alt="Advantage" width={100} height={500} />
              <p className="text-[#035758] text-lg lg:w-[60%] w-[60%] leading-5 text-center m-auto">2D documentation with LayOut</p>
            </div>

            {/* 03 */}
            <div className="">
              <Image className="m-auto" src="/assets/images/product/icons/icon04.png" alt="Advantage" width={100} height={500} />
              <p className="text-[#035758] text-lg lg:w-[60%] w-[60%] leading-5 text-center m-auto">Advanced tools like Revit Importer and Sefaira (Studio)</p>
            </div>

            {/* 03 */}
            <div className="">
              <Image className="m-auto" src="/assets/images/product/icons/icon05.png" alt="Advantage" width={100} height={500} />
              <p className="text-[#035758] text-lg lg:w-[60%] w-[60%] leading-5 text-center m-auto">Works on web, desktop, and iPad</p>
            </div>

            {/* 03 */}
            <div className="">
              <Image className="m-auto" src="/assets/images/product/icons/icon06.png" alt="Advantage" width={100} height={500} />
              <p className="text-[#035758] text-lg lg:w-[60%] w-[60%] leading-5 text-center m-auto">Huge Extension Warehouse for plugins and automations</p>
            </div>


          </div>


        </div>

        </div>


    </>
  );
};

export default SketchupAdvantage;