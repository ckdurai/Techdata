import Image from 'next/image';
import Link from 'next/link';
const LetsConnect = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 text-[#110629] lg:mb-16 mb-10'>


                <div className='custom-shadow rounded-xl mt-5 lg:flex justify-between items-center'>

                    <div className='px-10 py-12'>
                        <p className='text-lg uppercase'>Lets Connect</p>
                        <h3 className='text-[#e21e23] lg:text-5xl lg:leading-[60px] mt-5 text-3xl font-semibold'>Let’s Build Smarter,<span className='block font-normal text-[#110629]'>Together</span></h3>
                        <p className='text-xl mt-5 lg:w-[70%]'>Future-proof your operations with our software, consulting, and training expertise.</p>

                        <div className='flex flex-wrap gap-3 mt-10 lg:space-y-0 space-y-1'>
                            <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Request Call Back</Link>
                            <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Schedule a Demo</Link>
                            <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Download Brochure</Link>
                        </div>

                    </div>

                    <Image className='lg:rounded-r-xl xs:rounded-b-xl' width={600} height={100} src="/assets/images/home/letsconnect.jpg" alt="Lets Connect"/>



                </div>


        </div>




    </>
  );
};

export default LetsConnect;