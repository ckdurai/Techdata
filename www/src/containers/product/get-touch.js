import Image from "next/image";
import ContactForm from "./form";

const GetTouch = () => {

  
  return (
    <>
        <div className='bg-[#fff] lg:py-20 py-10'>
            <div className='max-w-7xl m-auto lg:px-0 px-5'>
                
                <h2 className='lg:text-4xl text-3xl text-[#035758] font-semibold text-center'>Get in Touch</h2>
                <p className="text-center text-lg mt-2 lg:w-[50%] m-auto">Looking for the right SketchUp solution? Whether  you are buying for a team, classroom, or entire organization, Tech Data is here to help.</p>


                <div className="grid lg:grid-cols-2 gap-10 justify-between lg:mt-16 items-center">

                    {/* 01 Left */}
                    <div>
                        <Image className="mt-10 lg:w-[100%] w-[80%] m-auto" src="/assets/images/product/3d-house-with-scaffolding.png" alt="Get in Touch" title="Get in Touch" width={500} height={500}/>
                    </div>
                    {/* 01 Left */}

                    {/* 01 Right */}
                    <div className="bg-white rounded-tl-[85px] p-10 border border-gray-200 explore-advantage bg-white">
                        <h3 className="text-2xl text-center text-[#035758] font-semibold mb-7">Enquire Now</h3>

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