import { datechStats } from '@/utils/index';

const Stats = () => {

  return (
    <>
        <div className='bg-[#DFFBFF] lg:py-10 py-7 lg:mt-20 mt-10'>
            <div className='max-w-7xl m-auto lg:px-0 px-5'>
                <h3 className='lg:text-2xl text-xl font-semibold text-[#110629] text-center'>{datechStats.heading}</h3>


                        <div className='flex lg:flex-row flex-col lg:gap-10 gap-5 justify-between lg:mt-10 mt-5'>
                        {datechStats.stats.map((item, index) => (
                            <div key={index} className='lg:mt-0 mt-3'>
                            <h4 className='lg:text-4xl text-3xl font-bold text text-center text-[#035758]'>
                                {item.value}
                            </h4>
                            <p className='text-center text-lg mt-1 text-[#565555]'>
                                {item.label}
                            </p>
                            </div>
                        ))}
                        </div>


            </div>
        </div>


    </>
  );
};

export default Stats;