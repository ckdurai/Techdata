const Hero = () => {

  return (
    <>
      <div className='bg-[#1b243a] lg:bg-[url("/assets/images/wheretobuy/banner.jpg")] bg-[url("/assets/images/wheretobuy/banner-mb.jpg")] bg-cover no-repeat lg:bg-center bg-center lg:py-14 py-14'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>
          <h1 className='text-white lg:text-4xl text-2xl lg:leading-[55px] font-semibold'>Connect with a SketchUp Partner near you</h1>
          <p className='text-md leading-6 text-white font-normal mt-2 lg:w-[55%]'>SketchUp’s global network of local partners understands your unique business and industry needs. Discover resellers, training, partner-developed solutions, implementation, support services, and more in your language and time zone.</p>
        </div>
      </div>
    </>
  );
};

export default Hero;