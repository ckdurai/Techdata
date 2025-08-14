const Hero = () => {

  return (
    <>
      <div className='bg-[#1b243a] lg:bg-[url("/assets/images/about/about-banner.jpg")] bg-[url("/assets/images/about/about-banner-mb.jpg")] bg-cover no-repeat lg:bg-center bg-center lg:py-42 py-14'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>
          <h1 className='text-white lg:text-5xl text-2xl lg:leading-[55px] font-bold'>Empowering Innovation.<br/>Evolving with Purpose.</h1>
          <p className='text-xl leading-8 text-white font-normal mt-5 lg:w-[40%]'>Backed by 37 years of leadership, we're redefining solutions for today's digital world.</p>
        </div>
      </div>
    </>
  );
};

export default Hero;