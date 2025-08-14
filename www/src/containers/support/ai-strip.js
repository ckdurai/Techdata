import Image from "next/image";

const AIStrip = () => {

  return (
    <>
      <div className='bg-[#202a38] bg-cover no-repeat bg-center lg:mt-20 mt-10'>
        <div className='max-w-7xl m-auto lg:px-0 px-5 grid lg:grid-cols-2 grid-cols-1 items-center lg:gap-x-28 gap-x-10 lg:pt-0 pt-10'>
          
          <p className='text-[27px] text-white font-normal mt-5 italic leading-10'>“The future of engineering will be defined by AI-integrated design, cloud-based workflows, and agile skill-building ecosystems—where software, support, and training converge to drive digital transformation across every sector.”</p>

          <Image className="lg:mt-0 mt-10" src="/assets/images/support/aistrip.png" alt="AI Strip" width={600} height={100} />

        </div>
      </div>
    </>
  );
};

export default AIStrip;