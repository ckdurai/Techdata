import Image from "next/image";
import Link from "next/link";

const SketchupProducts = () => {


  return (
    <>
        <div className='bg-[#DFFBFF] lg:py-20 py-7 bg-[url("/assets/images/home/white-bg.png")] no-repeat bg-cover bg-center'>
            <div className='max-w-7xl m-auto lg:px-0 px-5'>
                <h2 className='lg:text-4xl text-3xl text-[#035758] font-semibold text-center'>Trimble SketchUp Products</h2>

                    {/* card section */}
                    <div className="grid lg:grid-cols-4 grid-cols-1 lg:gap-10 gap-5 mt-10">
                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event01.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 01</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Know More</Link>
                            </div>
                        </div>
                        {/* 02 */}

                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event02.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 02</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Know More</Link>
                            </div>
                        </div>
                        {/* 02 */}


                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event03.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 03</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Know More</Link>
                            </div>
                        </div>
                        {/* 02 */}

                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event01.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 03</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Know More</Link>
                            </div>
                        </div>
                        {/* 02 */}


                    </div>



            </div>
        </div>


    </>
  );
};

export default SketchupProducts;