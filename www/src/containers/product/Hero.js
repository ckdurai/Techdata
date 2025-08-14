import Link from "next/link";
const Hero = () => {

  return (
    <>
      <div className='lg:bg-[url("/assets/images/product/banner.png")] bg-[url("/assets/images/product/banner.png")] bg-cover no-repeat lg:bg-center bg-center lg:py-16 py-14'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>
          <h1 className='text-white lg:text-4xl text-2xl lg:leading-[55px] font-semibold'>Trimble SketchUp Products</h1>
          <h2 className="text-[#AAF6FF] lg:text-3xl text-xl font-semibold">Design in 3D. Work in Reality.</h2>
          <p className='text-md leading-6 text-white font-normal mt-2 lg:w-[55%]'>From quick ideation to detailed construction models, SketchUp brings your imagination to life with speed, accuracy, and flexibility - now available through Tech Data.</p>
          <div className="lg:flex lg:gap-5 mt-10 lg:space-y-0 space-y-2">
            <Link className='hover:bg-[#08BED5] bg-[#fff] text-[#035758] hover:text-[#fff] hover:border-[#08BED5] border border-[#fff] hover:border-[#08BED5] px-10 py-2 rounded-full lg:text-lg block text-sm text-center font-medium hover:scale-105 transition-all duration-300' href="/contactus/">Explore Plans</Link>
            <Link className='hover:bg-[#08BED5] bg-[#fff] text-[#035758] hover:text-[#fff] hover:border-[#08BED5] border border-[#fff] hover:border-[#08BED5] px-10 py-2 rounded-full lg:text-lg block text-sm text-center font-medium hover:scale-105 transition-all duration-300' href="/contactus/">Request a Demo</Link>
            <Link className='hover:bg-[#08BED5] bg-[#fff] text-[#035758] hover:text-[#fff] hover:border-[#08BED5] border border-[#fff] hover:border-[#08BED5] px-10 py-2 rounded-full lg:text-lg block text-sm text-center font-medium hover:scale-105 transition-all duration-300' href="/contactus/">Get a Quote</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;