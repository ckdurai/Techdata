import Image from 'next/image';
import Link from 'next/link';
const TechnicalSupport = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 text-[#110629]'>

          <h2 className='lg:text-5xl text-3xl font-normal text-[#10142a] lg:mt-4 mt-2'><span className='text-[#e21e23] font-bold'>Technical</span> Support Services</h2>
          <p className='mt-5 text-lg font-semibold'>Performance-Driven, OEM-Level Technical Support</p>
          <p className='lg:mt-10 mt-5 text-lg'>Our support services ensure your technology investments deliver consistent performance, efficiency, and business value.</p>

          <h3 className='lg:mt-14 mt-10 lg:text-4xl text-2xl text-[#2c3e50] font-semibold'>Our Support Offerings Include:</h3>

          <div className='grid lg:grid-cols-3 grid-cols-1 lg:gap-10 gap-7 lg:space-y-4 space-y-4 lg:mt-14 mt-6'>

            {/* 01 */}
            <div className=''>
              <Image src="/assets/images/support/icons/onboard.png" alt="Technical Support" width={60} height={100} />
              <h4 className='text-[#0c241a] font-semibold mt-3 text-2xl'>Installation & Onboarding</h4>
              <p className='mt-2 text-md lg:w-[80%]'>Hassle-free setup and configuration assistance for software platforms and tools.</p>
            </div>

            {/* 02 */}
            <div className=''>
              <Image src="/assets/images/support/icons/enablement.png" alt="Technical Support" width={60} height={100} />
              <h4 className='text-[#0c241a] text-2xl font-semibold mt-3'>User Enablement</h4>
              <p className='mt-2 text-md lg:w-[80%]'>Hands-on guidance with tool features, AI plug-ins, and workflow templates to drive user adoption.</p>
            </div>

            {/* 03 */}
            <div className=''>
              <Image src="/assets/images/support/icons/troubleshooting.png" alt="Technical Support" width={60} height={100} />
              <h4 className='text-[#0c241a] text-2xl font-semibold mt-3'>Troubleshooting & Upgrades</h4>
              <p className='mt-2 text-md lg:w-[80%]'>Fast, expert resolution of technical issues, performance lags, and software migrations.</p>
            </div>

            {/* 03 */}
            <div className=''>
              <Image src="/assets/images/support/icons/advanced.png" alt="Technical Support" width={60} height={100} />
              <h4 className='text-[#0c241a] text-2xl font-semibold mt-3'>Advanced Integration</h4>
              <p className='mt-2 text-md lg:w-[80%]'>Seamless integration with APIs, ERP, CRM, and AI automation tools.</p>
            </div>

            {/* 03 */}
            <div className=''>
              <Image src="/assets/images/support/icons/level.png" alt="Technical Support" width={60} height={100} />
              <h4 className='text-[#0c241a] text-2xl font-semibold mt-3'>Enterprise-Level SLAs</h4>
              <p className='mt-2 text-md lg:w-[80%]'>Customised support packages with guaranteed response times and escalation protocols.</p>
            </div>

            {/* 03 */}
            <div className=''>
              <Image src="/assets/images/support/icons/built.png" alt="Technical Support" width={60} height={100} />
              <h4 className='text-[#0c241a] text-2xl font-semibold mt-3'>Built on Trust</h4>
              <p className='mt-2 text-md lg:w-[80%]'>Decades-long client partnerships founded on consistent service excellence and technical expertise.</p>
            </div>


          </div>

        </div>
    </>
  );
};

export default TechnicalSupport;