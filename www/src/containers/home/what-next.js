import Image from 'next/image';
import Link from 'next/link';
const WhatNext = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-24 mt-10 lg:px-0 px-5'>

          <div className='bg-[#e21e23] rounded-xl lg:flex items-center'>
            <Image className='rounded-xl' width={650} height={100} src="/assets/images/home/what-next.jpg" alt="What Next" title="What Next"/>
            <div className='text-white lg:px-12 px-6 lg:py-14 py-10'>
              <p className='uppercase text-white lg:text-lg text-sm'>Stronger, Smarter, and More Aligned</p>
              <h2 className='lg:text-5xl text-4xl font-light lg:mt-5 mt-2'>Built for <span className='font-semibold'>What’s Next</span></h2>
              <p className='mt-3 leading-7 lg:text-lg text-md lg:mt-5'>After five years of strategic evolution, we're re-entering the market with renewed energy and a sharper focus on what today’s engineering enterprises need most.</p>

              <ul className='text-lg list-disc ml-5 lg:mt-8 mt-5 space-y-2'>
                <li>Re-engineered delivery model</li>
                <li>Expanded industry coverage</li>
                <li>Revamped support systems</li>
                <li>Enhanced digital capabilities</li>
              </ul>

              <Link href="/contactus/" className='items-center gap-2 mt-8 bg-[#2c3e50] px-5 py-2 rounded-lg inline-block text-lg font-medium'>
                <p>Our Commitment</p>
              </Link>

            </div>
          </div>


        </div>
    </>
  );
};

export default WhatNext;