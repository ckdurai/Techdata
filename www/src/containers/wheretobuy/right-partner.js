import { MapPin, Mail } from "lucide-react";
import Image from "next/image";

const RightPartner = () => {

  return (
    <>
        <div className="bg-[#DFFBFF] lg:py-16 py-10 lg:px-0 px-6">
            <div className='max-w-7xl m-auto'>

            <h2 className="lg:text-4xl text-2xl text-[#035758] font-semibold">Find the right partner for you</h2>
            <p className="text-md mt-10">
                <span className="text-xl block font-semibold">Distributor</span>
                Our distributors handle the recruiting and managing of their reseller network and are highly capable in sales, training, and technical support.
            </p>
            <p className="text-md mt-10">
                <span className="text-xl block font-semibold">Education Partner</span>
                Dedicated partners with extensive skills, knowledge, and expertise to support all of your education needs.
            </p>
            <p className="text-md mt-10">
                <span className="text-xl block font-semibold">Online Store</span>
                Explore a dedicated online storefront from partners with information about SketchUp’s plans.
            </p>
            <p className="text-md mt-10">
                <span className="text-xl block font-semibold">Authorized Reseller</span>
                Our authorized resellers are experts in selling, deploying, and supporting SketchUp plans.
            </p>
            <p className="text-md mt-10">
                <span className="text-xl block font-semibold">Authorized Training Center</span>
                We have partners that are SketchUp-authorized – allowing them to offer high-quality training led by a Certified Trainer.
            </p>
            <p className="text-md mt-10">
                <span className="text-xl block font-semibold">Government Partner</span>
                To support the specific needs of government customers, we have partners with extensive industry knowledge and expertise.
            </p>

            </div>
        </div>


    </>
  );
};

export default RightPartner;