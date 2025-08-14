import Image from 'next/image';
import Link from 'next/link';
const ContentSection = () => {

  return (
    <>
        <div className='bg-[#fff] lg:py-20 py-10'>
        <div className='max-w-7xl m-auto lg:px-0 px-5 text-[#110629]'>

          <h2 className='lg:text-5xl text-3xl font-normal text-[#10142a]'><span className='text-[#e21e23] font-bold'>Built to Scale. Driven by Impact.</span></h2>
          <p className='lg:mt-10 mt-5 text-lg'>At CADD Centre Software Solutions, we go beyond software reselling—we act as your strategic technology partner, offering domain-driven consulting services that ensure your software investments are seamlessly integrated, fully adopted, and aligned with your business goals. We specialise in end-to-end lifecycle support for project and portfolio management, CAD/CAE, and engineering workflow platforms, with a strong focus on industry-specific outcomes.</p>


          <div className='lg:flex gap-20 mt-12 justify-between items-center'>
            <div className='lg:text-3xl text-2xl font-normal lg:w-[25%] text-[#10142a] lg:leading-10'>From tailored implementation to end-to-end lifecycle support, we deliver scalable, integrated solutions that turn your software investments into measurable business outcomes.</div>
            <Image className='lg:w-[75%] lg:mt-0 mt-10' src="/assets/images/services/system-tech.png" alt="Built to Scale. Driven by Impact." width={600} height={100}/>
          </div>


          

        </div>


        </div>
    </>
  );
};

export default ContentSection;