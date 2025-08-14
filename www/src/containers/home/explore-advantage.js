import Image from 'next/image';
import { datechAdvantages, BrandLogos } from '@/utils/index';

const ExploreAdvantage = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5'>


            <div className='grid lg:grid-cols-3 grid-cols-1 lg:gap-20 gap-10 items-center text-[#110629] justify-between'>
                <div className='col-span-2'>

                    <h3 className='lg:text-2xl text-xl mt-3 font-semibold text-[#08BED5]'>Explore the Datech Solutions Advantage</h3>

                    <div className='grid lg:grid-cols-2 gap-2 justify-between mt-7 lg:space-y-5 space-y-4'>
                        {datechAdvantages.map((advantage, index) => (
                            <div key={index} className='flex gap-3 text-md items-center'><Image src={advantage.icon} alt="What We" width={20} height={20} /> {advantage.text}</div>
                        ))}
                    </div>

                </div>

                <div className='flex gap-5'>
                    {BrandLogos.map((logo, index) => (
                        <div key={index} className='custom-shadow px-3 py-5'><Image className='w-full' src={logo.logo} alt="What We" width={500} height={500} /></div>
                    ))}
                </div>


            </div>
                

        </div>


    </>
  );
};

export default ExploreAdvantage;