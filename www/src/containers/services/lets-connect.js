import Link from 'next/link';
const LetsConnect = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-30 mt-10 lg:px-0 px-5 text-[#110629] lg:mb-16 mb-10'>


                <div className='custom-shadow bg-[#e9f1ff] lg:p-20 p-5 rounded-2xl text-center border border-[#c4daf0]'>

                  <h2 className='lg:text-3xl text-2xl font-semibold lg:leading-10 leading-9 text-center'>We deliver more than technology. <span className='text-[#e42127]'>We deliver outcomes.</span></h2>
                  <p className='lg:mt-8 mt-5 lg:text-lg'>With domain-aligned consulting, full-stack integration, and training that sticks, CADD Centre Software Solutions ensures your tech investment pays off—faster. By combining domain-specific consulting with hands-on deployment, user enablement, and lifecycle support, we ensure your engineering tools work exactly the way your business needs them to—driving productivity, minimizing downtime, and maximizing ROI from day one.</p>

                  <div className='flex flex-wrap gap-3 lg:mt-16 mt-8 lg:space-y-0 space-y-1 justify-center'>
                            <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Request Call Back</Link>
                            <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Schedule a Demo</Link>
                            <Link href="/contactus/" className='hover:bg-[#2c3e50] hover:text-white border border-[#2c3e50] inline-block text-[#2c3e50] px-5 py-2 rounded-lg lg:text-lg font-medium'>Download Brochure</Link>
                        </div>



                </div>


        </div>




    </>
  );
};

export default LetsConnect;