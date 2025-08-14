import EventCarousel from "./event-card";
import { events } from "@/utils";

const NewsEvents = () => {

  return (
    <>
        <div className='bg-[#DFFBFF] lg:py-20 py-7 bg-[url("/assets/images/home/white-bg.png")] no-repeat bg-cover bg-center'>
            <div className='max-w-7xl m-auto lg:px-0 px-5'>
                <h2 className='lg:text-4xl text-3xl text-[#035758] font-semibold text-center'>News & Events</h2>

              <EventCarousel events={events} autoplay={true} autoplayInterval={5000} />


            </div>
        </div>


    </>
  );
};

export default NewsEvents;