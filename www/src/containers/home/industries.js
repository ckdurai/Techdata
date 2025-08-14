import Image from 'next/image';
import Link from 'next/link';
const Industries = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-24 mt-10 lg:px-0 px-5 text-[#110629]'>

          <p className='uppercase lg:text-lg text-sm'>Industries We Serve</p>
          <h2 className='lg:text-5xl text-4xl font-normal text-[#110629] lg:mt-4 mt-2'>Built for Every <span className='text-[#e21e23] font-bold'>Engineering Ecosystem</span></h2>
          <p className='mt-5 text-lg'>From infrastructure to innovation, our solutions are engineered for every sector that builds the world. We partner with organizations across:</p>


          <div className='grid lg:grid-cols-4 grid-cols-1 gap-x-6 gap-y-5 items-center justify-between mt-7'>
          
          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/01.png" alt='Industries'/>
            <p className='text-lg'>Architecture, Engineering<br/>& Construction </p>
          </div>

          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/02.png" alt='Industries'/>
            <p className='text-lg'>Automotive &<br/>Mobility</p>
          </div>

          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/03.png" alt='Industries'/>
            <p className='text-lg'>Manufacturing &<br/>Industrial Design</p>
          </div>

          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/04.png" alt='Industries'/>
            <p className='text-lg'>Energy &<br/>Utilities</p>
          </div>


          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/05.png" alt='Industries'/>
            <p className='text-lg'>Aerospace<br/>& Defense</p>
          </div>


          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/06.png" alt='Industries'/>
            <p className='text-lg'>BFSI &<br/>Financial Services</p>
          </div>

          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/07.png" alt='Industries'/>
            <p className='text-lg'>Public Infrastructure<br/>& Smart Cities</p>
          </div>

          <div className='flex gap-5 items-center mt-5'>
            <Image className='rounded-lg' width={60} height={100} src="/assets/images/home/icons/08.png" alt='Industries'/>
            <p className='text-lg'>Education &<br/>Skill Development</p>
          </div>


          </div>


        </div>
    </>
  );
};

export default Industries;