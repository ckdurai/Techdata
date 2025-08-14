import { Check } from "lucide-react";
import Image from "next/image";

const Modelling = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 lg:mb-20 mb-12'>

          <h2 className="lg:text-4xl text-2xl text-[#035758] font-semibold text-center">Tools That Go Beyond Modeling</h2>
          <h3 className="lg:text-2xl text-xl lg:mt-3 mt-1 font-semibold text-[#08BED5] text-center">SketchUp is a Full Design-to-Delivery Ecosystem</h3>
          <p className="text-center mt-2 text-light text-md lg:w-[75%] m-auto">Whether  you are sketching conceptually or preparing documentation, SketchUp brings everything into one visual workflow.</p>


          <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-12 justify-between items-center gap-5 mt-10">

            <div>
              <h4 className="text-2xl font-semibold mt-10">Included Tools</h4>
              <ul className="list-disc marker:text-[#035758] ml-5 space-y-3 mt-3 text-md list-image-[url(/assets/images/product/checkmark.png)] bg-scroll-[10px] space-y-7 mt-5">
                <li><span className="font-semibold">LayOut:</span> Turn 3D models into professional 2D drawings</li>
                <li><span className="font-semibold">Style Builder:</span> Customize visual line styles and graphics</li>
                <li><span className="font-semibold">Trimble Connect:</span> Cloud collaboration, versioning, and commenting</li>
                <li><span className="font-semibold">3D Warehouse:</span> Download thousands of pre-made objects and components</li>
                <li><span className="font-semibold">Extension Warehouse:</span> Add-ons for rendering, automation, detailing, and more</li>
              </ul>

              <h4 className="text-2xl font-semibold mt-10">Studio-Exclusive Additions</h4>
              <ul className="list-disc marker:text-[#035758] ml-5 space-y-3 mt-3 text-md list-image-[url(/assets/images/product/checkmark.png)] bg-scroll-[10px] space-y-7 mt-5">
                <li><span className="font-semibold">Sefaira:</span> Real-time energy & daylight performance analysis</li>
                <li><span className="font-semibold">Scan Essentials:</span> Import and model over point cloud/LiDAR data</li>
                <li><span className="font-semibold">Revit Importer:</span> Convert Revit (.rvt) models directly to SketchUp geometry</li>
              </ul>

            </div>

            <div>
              <Image className="lg:w-[90%] ml-auto" width={500} height={500} src="/assets/images/product/3dprint.png" alt="Modelling" title="Modelling"/>
            </div>

          </div>

        </div>


    </>
  );
};

export default Modelling;