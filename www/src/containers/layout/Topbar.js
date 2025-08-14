import { PhoneCall } from "lucide-react";


const Topbar = () => {

  return (
    <>
      <div className="max-w-7xl mx-auto p-2 lg:text-right text-center">
        <p className="lg:text-[15px] text-900 text-xs font-medium text-black font-normal flex gap-2 justify-end hover:text-indigo-900 items-center"><PhoneCall className="w-4"/><a href="tel:+918122332233">+91 81223 32233</a></p>
      </div>
    </>
  );
};

export default Topbar;