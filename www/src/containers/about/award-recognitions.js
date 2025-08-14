import Image from 'next/image';
import Link from 'next/link';
const AwardRecognitions = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:mx-auto mx-5 lg:px-10 px-5 text-[#ffffff] bg-[#222931] py-10 rounded-2xl lg:bg-[url("/assets/images/about/bg.png")] no-repeat bg-center bg-cover'>

            <div className='flex items-center gap-2 justify-between'>
                <div>
                    <p className='uppercase text-lg'>GLOBAL RECOGNITIONs</p>
                    <h2 className='lg:text-4xl text-3xl lg:mt-2 mt-2 font-semibold text-[#f7bb4e]'>Awards & Recognitions</h2>
                </div>
                <Image src="/assets/images/about/award.png" alt="Technical Support" width={100} height={100} />
            </div>

            <p className='mt-5'>CADD Centre Software Solutions has consistently been recognized by global technology leaders for excellence in sales performance, education delivery, and strategic partnership. These recognitions reflect our enduring commitment to performance, integrity, and customer success.</p>

            <div className='lg:flex gap-14 mt-10 items-end pb-10 border-b-2 border-[#e42127]'>

                <div className='space-y-4 lg:w-[22%]'>
                    <p className='text-[#f7bb4e] text-4xl'>2012</p>
                    <Image src="/assets/images/about/logo/oracle.png" alt="Technical Support" width={140} height={100} />
                    <p className='mt-2 text-sm'>Growth Partner of the Year</p>
                </div>

                <div className='bg-white lg:w-[2px] lg:h-20'></div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <p className='text-[#f7bb4e] text-4xl'>2010</p>
                    <Image src="/assets/images/about/logo/primavera.png" alt="Technical Support" width={140} height={100} />
                    <p className='mt-2 text-sm'>Certified Partner</p>
                </div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <Image src="/assets/images/about/logo/solidworks.png" alt="Technical Support" width={170} height={100} />
                    <p className='mt-2 text-sm'>Top Reseller - Education, Asia</p>
                </div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <Image src="/assets/images/about/logo/primavera.png" alt="Technical Support" width={170} height={100} />
                    <p className='mt-2 text-sm'>100% Club Award</p>
                </div>

            </div>



            <div className='lg:flex gap-14 mt-10 items-end pb-10 border-b-2 border-[#e42127]'>

                <div className='space-y-4 lg:w-[22%]'>
                    <p className='text-[#f7bb4e] text-4xl'>2009</p>
                    <Image src="/assets/images/about/logo/solidworks.png" alt="Technical Support" width={160} height={100} />
                    <p className='mt-2 text-sm'>Top Education Reseller (Revenue)</p>
                </div>

                <div className='bg-white lg:w-[2px] lg:h-20'></div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <p className='text-[#f7bb4e] text-4xl'>2008</p>
                    <Image src="/assets/images/about/logo/solidworks.png" alt="Technical Support" width={160} height={100} />
                    <p className='mt-2 text-sm'>President's Club</p>
                </div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <Image src="/assets/images/about/logo/solidworks.png" alt="Technical Support" width={170} height={100} />
                    <p className='mt-2 text-sm'>Top Education Reseller - Asia</p>
                </div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <Image src="/assets/images/about/logo/primavera.png" alt="Technical Support" width={170} height={100} />
                    <p className='mt-2 text-sm'>Primaclub Award</p>
                </div>

            </div>


            <div className='lg:flex gap-14 mt-10 items-end'>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <p className='text-[#f7bb4e] text-4xl'>2007</p>
                    <Image src="/assets/images/about/logo/solidworks.png" alt="Technical Support" width={160} height={100} />
                    <p className='mt-2 text-sm'>President's Club</p>
                </div>

                <div className='space-y-4 lg:mt-0 mt-10'>
                    <Image src="/assets/images/about/logo/solidworks.png" alt="Technical Support" width={160} height={100} />
                    <p className='mt-2 text-sm'>Top Education Reseller - Asia</p>
                </div>

            </div>



        </div>
    </>
  );
};

export default AwardRecognitions;