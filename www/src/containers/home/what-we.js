import Image from 'next/image';
import Link from 'next/link';
const WhatWe = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-24 mt-10 lg:px-0 px-5'>


            <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 items-start text-[#110629]'>
                <div>
                    <h2 className='lg:text-5xl text-5xl text-[#2c3e50] font-light'>What we <span className='text-[#e21e23] font-bold'>do</span></h2>
                    <p className='lg:mt-8 mt-5 text-lg lg:w-[80%]'>Delivering cutting-edge CAD, CAE, and AI-powered solutions tailored to accelerate your engineering projects. From software licensing and consulting to digital engineering and enterprise support, we empower your team at every step.</p>
                    <Link href="/contactus/" className='lg:mt-8 mt-5 inline-block px-5 py-2 bg-[#2c3e50] text-white text-lg rounded-lg hover:bg-[#e21e23] hover:text-white transition-all duration-300'>View Full Service Suite</Link>
                </div>

                <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 justify-between'>

                    {/* 01 */}
                    <div className='bg-[url(/assets/images/home/course/course01.png)] bg-cover bg-center bg-no-repeat px-6 rounded-2xl'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white text-2xl font-semibold'>Software Software<br/>& Licensing</h3>
                            <p className='pt-2 text-lg'>Access industry-leading CAD, CAE, PLM, BIM & EPPM tools tailored to your domain.</p>
                        </div>
                    </div>
                    {/* 01 */}

                    {/* 01 */}
                    <div className='bg-[url(/assets/images/home/course/course02.png)] bg-cover bg-center bg-no-repeat px-6 rounded-2xl'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white text-2xl font-semibold'>Implementation<br/>Consulting</h3>
                            <p className='pt-2 text-lg'>Achieve faster deployment with expert-led configuration and process</p>
                        </div>
                    </div>
                    {/* 01 */}

                </div>

            </div>
                
            <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 items-start text-[#110629] mt-5'>

                <div>
                    {/* 01 */}
                    <div className='bg-[url(/assets/images/home/course/course03.png)] bg-cover bg-center bg-no-repeat px-6 rounded-2xl lg:w-[300px] mr-0 ml-auto'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white text-2xl font-semibold'>Digital Engineering<br/>& DevOps</h3>
                            <p className='pt-2 text-lg'>Bridge design to delivery with scalable, cloud-native engineering workflows.</p>
                        </div>
                    </div>
                    {/* 01 */}
                </div>

                <div className='grid lg:grid-cols-2 grid-cols-1 gap-5 justify-between'>

                    {/* 01 */}
                    <div className='bg-[url(/assets/images/home/course/course04.png)] bg-cover bg-center bg-no-repeat px-6 rounded-2xl'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white text-2xl font-semibold'>AI-Integrated<br/>Training</h3>
                            <p className='pt-2 text-lg'>Empower teams with future-ready skills through AI-powered learning pathways.</p>
                        </div>
                    </div>
                    {/* 01 */}

                    {/* 01 */}
                    <div className='bg-[url(/assets/images/home/course/course05.png)] bg-cover bg-center bg-no-repeat px-6 rounded-2xl'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white text-2xl font-semibold'>Enterprise<br/>Support</h3>
                            <p className='pt-2 text-lg'>Rely on expert assistance from installation to API-level customizations and upgrades.</p>
                        </div>
                    </div>
                    {/* 01 */}

                </div>

            </div>


        </div>




    </>
  );
};

export default WhatWe;