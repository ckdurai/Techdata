import Image from 'next/image';
import Link from 'next/link';
const CaseStudy = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-24 mt-10 lg:px-0 px-5 text-[#110629]'>


            
            
            <div className='grid lg:grid-cols-2 grid-cols-1 gap-10'>


                <div>
                    <p className='text-lg uppercase'>Recognition</p>
                <div className='custom-shadow px-6 lg:py-16 py-12 rounded-xl mt-5 lg:min-h-[520px] min-h-auto'>

                <div className='grid lg:grid-cols-2 grid-cols-1 gap-10 justify-between items-center'>

                    <div className='text-center'>
                        <Image className='m-auto' width={220} height={100} src="/assets/images/home/logos/dss.png" alt="Recognition" title="Recognition"/>
                        <p className='lg:text-3xl text-3xl font-semibold mt-8'>Top Reseller</p>
                        <p className='text-xl mt-1'>(2007-2010)</p>
                    </div>

                    <div className='text-center'>
                        <Image className='m-auto' width={220} height={100} src="/assets/images/home/logos/oracle.png" alt="Recognition" title="Recognition"/>
                        <p className='lg:text-3xl text-3xl font-semibold mt-8'>Growth Partner</p>
                        <p className='text-xl mt-1'>(2012)</p>
                    </div>

                    <div className='text-center mt-10'>
                        <Image className='m-auto' width={200} height={100} src="/assets/images/home/logos/oracle-primavera.png" alt="Recognition" title="Recognition"/>
                        <p className='lg:text-3xl text-3xl font-semibold mt-8'>100% CLUB</p>
                    </div>

                    <div className='text-center'>
                        <p className='lg:text-3xl font-normal text-xl mt-8'>Trusted by</p>
                        <p className='lg:text-3xl text-3xl font-semibold'>1000+ Firms</p>
                    </div>


                </div>

                </div>
                </div>


                <div>
                <p className='text-lg uppercase'>Case Study</p>
                <div className='custom-shadow px-6 lg:py-16 py-12 rounded-xl mt-5 lg:flex gap-10 items-start lg:min-h-[520px] min-h-auto'>

                    <Image className='!m-0' width={100} height={100} src="/assets/images/home/logos/kr-logo.png" alt="Recognition" title="Recognition"/>
                    <div>
                        <h3 className='lg:text-3xl text-3xl text-[#e21e23] font-bold lg:mt-0 mt-5'>Transforming</h3>
                        <p className='lg:text-2xl text-xl text-[#110629] font-medium'>Project Management at Scale</p>
                        <p className='text-lg mt-5'>CADD Centre's implementation of Primavera transformed our project tracking systems across all departments.</p>
                        <p className='text-lg font-semibold mt-5'>Program Manager, Konkan Railways (KRCL)</p>
                        <Link href="/case-study/" className='bg-[#e21e23] hover:bg-[#2c3e50] lg:mt-28 mt-10 inline-block text-white px-5 py-2 rounded-lg lg:text-xl font-medium'>See More Success Stories</Link>
                    </div>

                </div>
                </div>



            </div>


        </div>




    </>
  );
};

export default CaseStudy;