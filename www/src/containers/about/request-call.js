import Image from 'next/image';
import Link from 'next/link';

const RequestCall = () => {

  return (
    <>
        <div className='max-w-7xl m-auto lg:px-0 px-5 lg:mt-24 mt-10 lg:mb-16 mb-12'>


            <div className='custom-shadow rounded-xl lg:mt-14 mt-10 lg:flex justify-between items-center bg-[#fff]'>

                <div className='lg:px-10 px-5 py-12'>
                    <p className='text-lg uppercase'>Rebooted. Ready. Reliable.</p>
                    <h3 className='text-[#e21e23] lg:text-4xl lg:leading-[45px] mt-3 text-2xl font-semibold'>The world has changed,<br/>and so have we.</h3>
                    <p className='text-lg mt-5 lg:w-[95%] text-[#110629]'>CADD Centre Software Solutions is here to help you navigate this new era with smarter tools, deeper expertise, and a service experience that’s built on trust.</p>

                    <div className='flex flex-wrap gap-3 mt-10 lg:space-y-0 space-y-1'>
                      <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Request Call Back</Link>
                      <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Schedule a Demo</Link>
                      <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Download Brochure</Link>
                    </div>


                </div>

                <Image className='lg:rounded-r-xl xs:rounded-b-xl' width={600} height={100} src="/assets/images/about/aboutimg.jpg" alt="Lets Connect"/>



            </div>






        </div>

    </>
  );
};

export default RequestCall;