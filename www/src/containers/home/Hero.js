import Image from 'next/image';
import Link from 'next/link';
const Hero = () => {

  return (
    <>
      <div className='bg-[#1b243a] bg-[url("/assets/images/home/banner.jpg")] bg-cover bg-center lg:py-20 py-14'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>
          <h1 className='text-white lg:text-5xl text-2xl lg:leading-[55px] font-bold'>Transforming businesses<br/>with intelligent software and<br/>expert consulting.</h1>
          <p className='text-white lg:text-lg text-sm font-normal mt-4'>CAD | CAE | IT | AI-Driven Project & Consulting Solutions.</p>
          <p className='text-white lg:text-lg text-sm font-normal mt-2'>37+ Years of Trusted Expertise. One Integrated Technology Partner.</p>

          <div className='grid lg:grid-cols-2 gap-5 mt-8 lg:w-[55%] lg:space-y-1'>

            {/* 01 */}
            <div className='flex gap-7 items-center text-white text-sm lg:text-lg'>
              <Image width={30} height={100} src='/assets/images/home/icons/compass.png' alt='compass'/>
              <p>Domain-Specific Consulting</p>
            </div>
            {/* 01 */}

            {/* 01 */}
            <div className='flex gap-5 items-center text-white text-sm lg:text-lg'>
              <Image width={40} height={100} src='/assets/images/home/icons/icon2.png' alt='compass'/>
              <p>Tailored Implementation</p>
            </div>
            {/* 01 */}

            {/* 01 */}
            <div className='flex gap-5 items-center text-white text-sm lg:text-lg'>
              <Image width={40} height={100} src='/assets/images/home/icons/icon3.png' alt='compass'/>
              <p>Scalable Solutions</p>
            </div>
            {/* 01 */}


            {/* 01 */}
            <div className='flex gap-5 items-center text-white text-sm lg:text-lg'>
              <Image width={40} height={100} src='/assets/images/home/icons/icon4.png' alt='compass'/>
              <p>AI-Integrated Learning Support</p>
            </div>
            {/* 01 */}


          </div>

          <div className='flex gap-5 mt-10'>
            <Link className='hover:bg-[#e7474c] text-white hover:border-[#e7474c] border border-[#fff] px-5 py-2 rounded-lg text-lg font-medium' href="/contactus/">Explore Solutions</Link>
            <Link className='hover:bg-[#e7474c] text-white hover:border-[#e7474c] border border-[#fff] px-5 py-2 rounded-lg text-lg font-medium' href="/contactus/">Talk to Expert</Link>
          </div>


        </div>
      </div>
    </>
  );
};

export default Hero;