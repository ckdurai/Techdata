import Image from 'next/image';
import Link from 'next/link';

const ExpertGuidance = () => {

  return (
    <>
      <div className='bg-[#ffffff] bg-cover no-repeat bg-center lg:mt-20 mt-10 lg:mb-20 mb-10'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>

            <div className='lg:text-2xl text-xl italic text-[#2c3e50] leading-9'>Whether you’re upskilling your team for Industry 4.0 or adopting cutting-edge tools in AI-driven engineering automation, <span className='font-semibold'>CADD Centre Software Solutions provides the training, tools, and technical backbone to ensure long-term success.</span></div>


            <div className='custom-shadow rounded-xl lg:mt-14 mt-10 lg:flex justify-between items-center bg-[#dfefff]'>

                <div className='lg:px-10 px-5 py-12'>
                    <p className='text-lg uppercase'>Lets Connect</p>
                    <h3 className='text-[#e21e23] lg:text-4xl lg:leading-[45px] mt-3 text-2xl font-semibold'>Need Expert Guidance<span className='font-normal text-[#110629]'> on<br/>Engineering Software and Solutions?</span></h3>
                    <p className='text-lg mt-5 lg:w-[95%] text-[#110629]'>Our specialists are here to help you streamline workflows, boost productivity, and unlock real value from your technology investments.</p>

                    <div className='flex flex-wrap gap-3 mt-10 lg:space-y-0 space-y-1'>
                        <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Request Call Back</Link>
                    </div>

                </div>

                <Image className='lg:rounded-r-xl xs:rounded-b-xl' width={600} height={100} src="/assets/images/support/system.jpg" alt="Lets Connect"/>



            </div>






        </div>
      </div>
    </>
  );
};

export default ExpertGuidance;