import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
const CoreCapabilities = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 text-[#110629]'>

          <h3 className='lg:mt-14 mt-10 lg:text-4xl text-2xl text-[#2c3e50] font-semibold'>Our Core Capabilities</h3>


          <div className='grid lg:grid-cols-3 grid-cols-1 lg:gap-10 gap-5 mt-10'>


                    {/* 01 */}
                    <div className='bg-[url(/assets/images/solutions/course/c01.jpg)] bg-cover bg-center bg-no-repeat px-6'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white lg:text-2xl text-xl font-semibold flex gap-2 items-center'><ArrowUpRight className='text-red-700 w-[40px] h-[40px]'/> Software Licensing &<br/>Custom Solutions</h3>
                            <p className='pt-5 text-lg'>We offer a curated portfolio of leading engineering software from trusted global brands—including CAD, CAM, CAE, BIM, EPPM and PLM tools. But we don’t stop at delivery we configure, customise, and integrate them into your workflow for real results.</p>
                        </div>
                    </div>
                    {/* 01 */}


                    {/* 01 */}
                    <div className='bg-[url(/assets/images/solutions/course/c02.jpg)] bg-cover bg-center bg-no-repeat px-6'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white lg:text-2xl text-xl font-semibold flex gap-2 items-center'><ArrowUpRight className='text-red-700 w-[40px] h-[40px]'/> Implementation &<br/>Process Consulting</h3>
                            <p className='pt-5 text-lg'>Get expert-led deployment and seamless integration tailored to your project needs. Whether you’re setting up BIM workflows, simulation pipelines, or smart manufacturing cells, our consultants ensure your tools work for you—efficiently.</p>
                        </div>
                    </div>
                    {/* 01 */}


                    {/* 01 */}
                    <div className='bg-[url(/assets/images/solutions/course/c03.jpg)] bg-cover bg-center bg-no-repeat px-6'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white lg:text-2xl text-xl font-semibold flex gap-2 items-center'><ArrowUpRight className='text-red-700 w-[40px] h-[40px]'/> Digital Engineering & DevOps</h3>
                            <p className='pt-5 text-lg'>Engineering is going digital. So are we. We support cloud-native deployment, CI/CD pipelines, microservices architecture, and DevOps best practices—bridging the gap between product design and scalable delivery.</p>
                        </div>
                    </div>
                    {/* 01 */}

                    {/* 01 */}
                    <div className='bg-[url(/assets/images/solutions/course/c04.jpg)] bg-cover bg-center bg-no-repeat px-6'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white lg:text-2xl text-xl font-semibold flex gap-2 items-center'><ArrowUpRight className='text-red-700 w-[40px] h-[40px]'/> Workforce Productivity<br/>Development</h3>
                            <p className='pt-5 text-lg'>Equip your teams with practical, industry-ready skills. Our structured learning paths, customised curriculum, and certification programs ensure effective skill adoption and lasting expertise.</p>
                        </div>
                    </div>
                    {/* 01 */}


                    {/* 01 */}
                    <div className='bg-[url(/assets/images/solutions/course/c05.jpg)] bg-cover bg-center bg-no-repeat px-6'>
                        <div className='text-white pt-[180px] pb-10'>
                            <h3 className='text-white lg:text-2xl text-xl font-semibold flex gap-2 items-center'><ArrowUpRight className='text-red-700 w-[40px] h-[40px]'/> Technical Documentation<br/>& Support</h3>
                            <p className='pt-5 text-lg'>Need user manuals, onboarding guides, or advanced troubleshooting? Our documentation and tech support teams deliver world-class clarity—so your users stay productive and confident.</p>
                        </div>
                    </div>
                    {/* 01 */}

                    <div className='italic text-[#2c3e50] text-2xl lg:pt-16 leading-10'>

                    “We turn engineering <span className='font-bold text-[#e21e23]'>ambition into impact</span>—with expert consulting, precision integration, and scalable digital solutions built to accelerate your industry’s transformation.”
                        
                    </div>


          </div>


        </div>
    </>
  );
};

export default CoreCapabilities;