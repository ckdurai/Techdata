import Image from 'next/image';
import Link from 'next/link';
const EngineeringExcellence = () => {

  return (
    <>
        <div className='max-w-7xl m-auto md:mt-20 mt-10 lg:px-0 px-5 text-[#110629]'>

          <h2 className='lg:text-5xl text-3xl font-normal text-[#10142a] lg:mt-4 mt-2'>Reviving a Legacy of <span className='text-[#e21e23] font-bold'>Engineering Excellence</span></h2>
          <p className='mt-6 text-xl font-semibold'>Rebooted. Ready. Reliable.</p>
          <p className='mt-7 text-lg'>After a strategic pause of 5 years, CADD Centre Software Solutions is proud to announce its revival—stronger, sharper, and more future-ready than ever. With a legacy of over 37 years, we return as India’s most trusted name in CAD, CAE, and Project Management solutions, committed to supporting industries and institutions with cutting-edge technology, expert training, and end-to-end consulting services.</p>


          <div className='text-white grid lg:grid-cols-3 gap-10 mt-10'>

            {/* 01 */}
            <div className='bg-[#e42127] p-7 rounded-2xl'>
              <Image src="/assets/images/about/icons/icons1.png" alt="Technical Support" width={60} height={100} />
              <h4 className='font-semibold mt-3 text-2xl'>Installation & Onboarding</h4>
              <p className='mt-2 text-md font-light'>Licensed distribution and implementation of leading CAD, CAE, PLM, ECM/DMS, and project management tools.</p>
            </div>

            {/* 01 */}
            <div className='bg-[#e42127] p-7 rounded-2xl'>
              <Image src="/assets/images/about/icons/icons2.png" alt="Technical Support" width={60} height={100} />
              <h4 className='font-semibold mt-3 text-2xl'>Corporate Training</h4>
              <p className='mt-2 text-md font-light'>Customised learning programs aligned to industry workflows and business goals.</p>
            </div>


            {/* 01 */}
            <div className='bg-[#e42127] p-7 rounded-2xl'>
              <Image src="/assets/images/about/icons/icons3.png" alt="Technical Support" width={60} height={100} />
              <h4 className='font-semibold mt-3 text-2xl'>Certification Programs</h4>
              <p className='mt-2 text-md font-light'>Skill validation through globally recognised credentials for students and working professionals.</p>
            </div>



          </div>

        </div>
    </>
  );
};

export default EngineeringExcellence;