import Image from "next/image";
import ContactForm from "./form";
import { getInTouchData } from "@/utils";

const GetTouch = () => {

  
  return (
    <>
        <div className='bg-[#fff] lg:py-20 py-10'>
            <div className='max-w-7xl m-auto lg:px-0 px-5'>
                
                <h2 className='lg:text-4xl text-3xl text-[#035758] font-semibold text-center'>{getInTouchData.title}</h2>
                <p className="text-center text-lg mt-2 lg:w-[50%] m-auto">{getInTouchData.subtitle}</p>


                <div className="grid lg:grid-cols-2 gap-10 justify-between lg:mt-16">

                    {/* 01 Left */}
                    <div>
                        <h4 className="text-xl font-semibold lg:mt-0 mt-7">{getInTouchData.expertTitle}</h4>
                        <ul className="list-disc marker:text-[#035758] ml-5 space-y-3 mt-3 text-md">
                            {getInTouchData.expertPoints.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                        <Image className="mt-10 lg:w-[90%] w-[80%] m-auto" src={getInTouchData.image} alt="Get in Touch" title="Get in Touch" width={500} height={500}/>
                    </div>
                    {/* 01 Left */}

                    {/* 01 Right */}
                    <div className="bg-white rounded-tl-[85px] p-10 border border-gray-200 explore-advantage">
                        <h3 className="text-2xl text-center text-[#035758] font-semibold mb-7">{getInTouchData.formTitle}</h3>

                        <ContactForm/>

                    </div>
                    {/* 01 Right */}

                </div>



            </div>
        </div>


    </>
  );
};

export default GetTouch;