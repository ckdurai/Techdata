import Image from 'next/image';
import Link from 'next/link';
const Reconnect = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:mx-auto mx-5 lg:px-10 px-5'>

            <h2 className='lg:text-5xl text-4xl text-[#2c3e50] text-center lg:mb-0 mb-10'>Why <span className='font-bold text-[#e42127]'>Reconnect</span> With Us Now</h2>   


            <div className='grid lg:grid-cols-5 text-[#110629] lg:gap-16 gap-5 justify-between'>

                <div className='lg:mt-16 mt-5'>
                    <Image className='lg:m-0 m-auto' width={90} height={90} src="/assets/images/about/icons/reboot.png" alt="Technical Support" />
                    <h4 className='font-semibold mt-3 text-2xl text-[#0c241a] lg:text-left text-center'>Reboot</h4>
                    <p className='mt-1 lg:text-sm text-lg lg:text-left text-center'>Resuming operations with renewed focus and technology stack.</p>
                </div>

                <div className='lg:mt-16 mt-5'>
                    <Image className='lg:m-0 m-auto' width={90} height={90} src="/assets/images/about/icons/experience.png" alt="Technical Support" />
                    <h4 className='font-semibold mt-3 text-2xl text-[#0c241a] lg:text-left text-center'>Experience</h4>
                    <p className='mt-1 lg:text-sm text-lg lg:text-left text-center'>Backed by 37+ years of market leadership and experience.</p>
                </div>

                <div className='lg:mt-16 mt-5'>
                    <Image className='lg:m-0 m-auto' width={90} height={90} src="/assets/images/about/icons/future.png" alt="Technical Support" />
                    <h4 className='font-semibold mt-3 text-2xl text-[#0c241a] lg:text-left text-center'>Future-Ready</h4>
                    <p className='mt-1 lg:text-sm text-lg lg:text-left text-center'>Expanding service portfolio to meet today’s industry needs.</p>
                </div>

                <div className='lg:mt-16 mt-5'>
                    <Image className='lg:m-0 m-auto' width={90} height={90} src="/assets/images/about/icons/trust.png" alt="Technical Support" />
                    <h4 className='font-semibold mt-3 text-2xl text-[#0c241a] lg:text-left text-center'>Trust</h4>
                    <p className='mt-1 lg:text-sm text-lg lg:text-left text-center'>Trusted by top companies, educators, and professionals across India.</p>
                </div>

                <div className='lg:mt-16 mt-5'>
                    <Image className='lg:m-0 m-auto' width={90} height={90} src="/assets/images/about/icons/support.png" alt="Technical Support" />
                    <h4 className='font-semibold mt-3 text-2xl text-[#0c241a] lg:text-left text-center'>Support</h4>
                    <p className='mt-1 lg:text-sm text-lg lg:text-left text-center'>Rebuilt support and training systems for stronger delivery.</p>
                </div>


            </div>

        </div>
    </>
  );
};

export default Reconnect;