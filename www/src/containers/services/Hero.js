const Hero = () => {

  return (
    <>
      <div className='bg-[#1b243a] lg:bg-[url("/assets/images/services/banner.jpg")] bg-[url("/assets/images/services/banner-mb.jpg")] bg-cover no-repeat lg:bg-center bg-center lg:py-42 py-14'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>
          <h1 className='text-white lg:text-5xl text-2xl lg:leading-[55px] font-bold'>Services</h1>
          <p className='text-xl leading-8 text-white font-normal mt-5 lg:w-[40%]'>One partner. Full transformation—from tech deployment to team readiness.</p>
        </div>
      </div>
    </>
  );
};

export default Hero;