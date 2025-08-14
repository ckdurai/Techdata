import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import Image from "next/image";

const CardSection = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 lg:mb-20 mb-12'>


            <div className='grid lg:grid-cols-4 grid-cols-1 justify-between lg:gap-12 gap-10'>

                {/* Left */}
                <div>

                    <div className="shadow-xl p-7 rounded-lg space-y-5 border border-gray-200">

                        <div className="flex gap-4"><input type="checkbox"/> <p className="font-semibold text-xl">News</p></div>
                        <div className="flex gap-4"><input type="checkbox"/> <p className="font-semibold text-xl">Videos</p></div>
                        <div className="flex gap-4"><input type="checkbox"/> <p className="font-semibold text-xl">Event</p></div>
                        <div className="flex gap-4"><input type="checkbox"/> <p className="font-semibold text-xl">Promotion</p></div>

                    </div>


                </div>
                {/* Left */}

                {/* Right */}
                <div className="lg:col-span-3">
                    <div className="flex gap-5 justify-between">
                        <h3 className="lg:text-4xl text-[#035758] font-semibold">Event</h3>
                        <select className="border border-gray-300 p-2 w-[220px]">
                            <option value="">Sort by</option>
                            <option>sort</option>
                        </select>
                    </div>

                    {/* card section */}
                    <div className="grid lg:grid-cols-3 grid-cols-1 lg:gap-10 gap-5 mt-10">
                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event01.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 01</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Download</Link>
                            </div>
                        </div>
                        {/* 02 */}

                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event02.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 02</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Download</Link>
                            </div>
                        </div>
                        {/* 02 */}


                        {/* 01 */}
                        <div className='rounded-tl-[85px] explore-advantage border border-gray-200 m-auto'>
                            <Image width={200} height={100} src="/assets/images/resources/card/event03.png" alt="Event 01" className="w-full" />
                            <div className="p-5 bg-white">
                                <h3 className="text-lg font-semibold">Event 03</h3>
                                <p className="text-sm mt-3 text-gray-600 line-clamp-3">Design functional, beautiful spaces - with accurate material finishes and real-time walkthroughs.</p>
                                <Link className="bg-linear-to-bl from-[#035758] block text-center w-[120px] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-3 text-white py-2 mt-3 rounded-full text-sm font-medium" href="#">Download</Link>
                            </div>
                        </div>
                        {/* 02 */}


                    </div>


                </div>
                {/* Right */}

            </div>
                

        </div>


    </>
  );
};

export default CardSection;