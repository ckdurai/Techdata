import Image from "next/image";
import Link from "next/link";

const BestChoice = () => {


  return (
    <>
        <div className='bg-linear-65 from-[#08BED5] to-[#04636F] lg:py-12 py-10'>
            <div className='max-w-7xl m-auto lg:px-0 px-5'>

                <h2 className='lg:text-4xl text-3xl text-[#fff] font-semibold text-center'>Why Trimble SketchUp is your best choice</h2>

                <div className="flex flex-wrap lg:gap-10 gap-5 lg:w-[80%] m-auto justify-center lg:mt-10 mt-5">
                    <div className="bg-white px-5 py-2 rounded-lg">Powerful and Flexible</div>
                    <div className="bg-white px-5 py-2 rounded-lg">Collaborative and Connected</div>
                    <div className="bg-white px-5 py-2 rounded-lg">Intuitive and Easy to Learn</div>
                    <div className="bg-white px-5 py-2 rounded-lg">Community and Support</div>
                    <div className="bg-white px-5 py-2 rounded-lg">Affordable and Flexible</div>
                </div>

            </div>
        </div>


    </>
  );
};

export default BestChoice;