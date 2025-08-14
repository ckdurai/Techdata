import Image from 'next/image';
import { DatechInfo } from '@/utils/index';
const DatechSolutions = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-10 mt-10 lg:px-0 px-5'>


            <div className='grid lg:grid-cols-2 grid-cols-1 lg:gap-20 gap-10 items-center text-[#110629] justify-between'>
                <div>
                    <h2 className='lg:text-5xl text-3xl text-[#035758] font-bold'>{DatechInfo.title}</h2>
                    <h3 className='lg:text-2xl text-xl mt-3 font-semibold text-[#08BED5]'>{DatechInfo.tagline}</h3>
                    <p className='lg:mt-8 mt-5 text-xl font-semibold'>{DatechInfo.desc1[0].bold} <span className='font-normal'>{DatechInfo.desc1[0].normal}</span></p>
                    <p className='lg:mt-8 mt-5 text-md text-light'>{DatechInfo.desc2}</p>
                    <p className='lg:mt-8 mt-5 text-md text-light'>{DatechInfo.desc3}</p>
                </div>

                <Image className='w-full' src={DatechInfo.image} alt="What We" width={500} height={500} />


            </div>
                

        </div>




    </>
  );
};

export default DatechSolutions;