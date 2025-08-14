import Image from 'next/image';
import Link from 'next/link';
const SmartSolutions = () => {

  return (
    <>
        <div className='bg-[#1d3049] bg-[url("/assets/images/home/servicesbg.jpg")] bg-cover bg-center lg:mt-24 mt-10 lg:py-20 py-10'>
        
            <div className='max-w-7xl m-auto lg:px-0 px-5 text-[#110629]'>

                <div className='lg:flex gap-5'>
                    {/* Left */}
                    <div className='text-white'>
                        <p className='uppercase lg:text-lg text-sm'>Services</p>
                        <h2 className='lg:text-5xl text-4xl lg:mt-4 mt-2 lg:leading-15 leading-10'>Smart<br/>Solutions.<span className='font-bold block'>Real Impact.</span></h2>
                        <p className='text-lg lg:w-[80%] mt-5 leading-7'>Whether upskilling fresh talent or supporting seasoned professionals, we deliver tailored training and dependable support designed for long-term success.</p>
                        <Link href="/contactus/" className='items-center gap-2 mt-8 bg-[#e21e23] px-5 py-2 rounded-lg inline-block lg:mb-0 mb-10 text-lg font-medium hover:bg-[#2c3e50] hover:text-white transition-all duration-300'>
                            Explore Solutions by Industry
                        </Link>
                    </div>
                    {/* Right */}

                    <div className='grid lg:grid-cols-2 grid-cols-1 gap-10'>

                       
                        {/* 01 */}
                        <div className='bg-white p-7 rounded-lg'>
                            <Image className='float-right mb-5' width={60} height={100} src="/assets/images/home/icons/ai.png" alt=""/>
                            <h2 className='clear-both lg:text-2xl text-xl font-medium'>Seamless Software Implementation</h2>
                            <p className='mt-4'>We ensure quick, efficient setup of your software platforms, tailored to your business needs.</p>
                        </div>
                        {/* 01 */}

                        {/* 01 */}
                        <div className='bg-white p-7 rounded-lg'>
                            <Image className='float-right mb-5' width={60} height={100} src="/assets/images/home/icons/system.png" alt=""/>
                            <h2 className='clear-both lg:text-2xl text-xl font-medium'>Smart System Integration & Process Mapping</h2>
                            <p className='mt-4'>We align your systems and workflows for smooth, connected operations across your organisation.</p>
                        </div>
                        {/* 01 */}

                        {/* 01 */}
                        <div className='bg-white p-7 rounded-lg'>
                            <Image className='float-right mb-5' width={60} height={100} src="/assets/images/home/icons/bulb.png" alt=""/>
                            <h2 className='clear-both lg:text-2xl text-xl font-medium'>Change Management & Workforce Upskilling</h2>
                            <p className='mt-4'>Your teams are equipped with role-specific training to adopt new tools confidently and efficiently.</p>
                        </div>
                        {/* 01 */}

                        {/* 01 */}
                        <div className='bg-white p-7 rounded-lg'>
                            <Image className='float-right mb-5' width={60} height={100} src="/assets/images/home/icons/support.png" alt=""/>
                            <h2 className='clear-both lg:text-2xl text-xl font-medium'>Proactive Support & Lifecycle Maintenance</h2>
                            <p className='mt-4'>Our support doesn’t stop after go-live — we keep your systems running optimally with ongoing maintenance and expert assistance.</p>
                        </div>
                        {/* 01 */}


                    </div>




                    <div>
                        
                    </div>
                </div>


            </div>


        </div>

    </>
  );
};

export default SmartSolutions;