import Link from 'next/link';
import { companyInfo } from '@/utils/index';
const Hero = () => {

 

  return (
    <>
      <div className='lg:bg-[url("/assets/images/home/sketchup-banner.png")] bg-[url("/assets/images/home/sketchup-banner-mb.png")] no-repeat bg-cover bg-center lg:py-58 py-12'>
        <div className='max-w-7xl m-auto lg:px-0 px-5 lg:pb-36 pb-36'>
          <h1 className='text-white lg:text-7xl text-3xl lg:leading-[55px] font-semibold'>{companyInfo.name}</h1>
          <p className='text-white lg:text-4xl text-sm font-light mt-7 lg:leading-[50px]'>{companyInfo.tagline}</p>


          <div className='lg:flex lg:gap-5 mt-10 lg:space-y-0 space-y-2'>
            <Link className='hover:bg-[#035758] text-white hover:border-[#08BED5] border border-[#fff] hover:border-[#035758] px-10 py-2 rounded-full lg:text-lg block text-sm text-center font-medium' href="/contactus/">{companyInfo.button1}</Link>
            <Link className='hover:bg-[#035758] bg-[#08BED5] text-white hover:border-[#035758] border border-[#08BED5] px-10 py-2 rounded-full lg:text-lg block text-sm text-center font-medium' href="/contactus/">{companyInfo.button2}</Link>
          </div>


        </div>
      </div>
    </>
  );
};

export default Hero;