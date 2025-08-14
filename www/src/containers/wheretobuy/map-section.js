import { MapPin, Mail } from "lucide-react";
import Image from "next/image";

const MapSection = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 lg:mb-20 mb-12'>


            <div className='grid lg:grid-cols-2 grid-cols-1 justify-between lg:gap-24 gap-10 items-center'>

                {/* Left */}
                <div>

                    <div className='explore-advantage px-10 py-5 rounded-lg'>
                        <h4 className='font-semibold text-xl'>Tech Data Singapore Pte Ltd</h4>
                        <div className='flex gap-3 mt-4 lg:text-md text-sm'><MapPin/> <p>6 Temasek Boulevard #20-03/04/05<br/>SunTec Tower4 Singapore 038986</p></div>
                        <div className='flex gap-3 mt-4 lg:text-md text-sm'><Mail/> <p>Marketing.DatechSolutions-APJ@tdworldwide.onmicrosoft.com</p></div>
                    </div>

                    <div className='explore-advantage px-10 py-5 rounded-lg lg:mt-10 mt-12'>
                        <h4 className='font-semibold text-xl'>Tech Data Singapore Pte Ltd</h4>
                        <div className='flex gap-3 mt-4 lg:text-md text-sm'><MapPin/> <p>6 Temasek Boulevard #20-03/04/05<br/>SunTec Tower4 Singapore 038986</p></div>
                        <div className='flex gap-3 mt-4 lg:text-md text-sm'><Mail/> <p>Marketing.DatechSolutions-APJ@tdworldwide.onmicrosoft.com</p></div>
                    </div>

                    <div className='explore-advantage px-10 py-5 rounded-lg lg:mt-10 mt-12'>
                        <h4 className='font-semibold text-xl'>Tech Data Singapore Pte Ltd</h4>
                        <div className='flex gap-3 mt-4 lg:text-md text-sm'><MapPin/> <p>6 Temasek Boulevard #20-03/04/05<br/>SunTec Tower4 Singapore 038986</p></div>
                        <div className='flex gap-3 mt-4 lg:text-md text-sm'><Mail/> <p>Marketing.DatechSolutions-APJ@tdworldwide.onmicrosoft.com</p></div>
                    </div>

                </div>
                {/* Left */}

                {/* Right */}
                <div className="">
                    <Image className="lg:w-[90%] w-[100%] lg:ml-auto ml-0" src="/assets/images/wheretobuy/map.jpg" alt="" title="" width={700} height={500}/>
                </div>
                {/* Right */}

            </div>
                

        </div>


    </>
  );
};

export default MapSection;