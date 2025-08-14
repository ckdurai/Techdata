import Image from "next/image";
import EnquiryForm from "./form";
type FormSectionProps = {
  brand: any;         
  state?: number;
  city?: number;
};
const FormSection = ({ brand, state = 0, city = 0 }: FormSectionProps) => {

  return (
    <>
        <div className='bg-blue-100 lg:py-20 py-10 lg:bg-[url(/assets/images/home/formbg.jpg)] bg-[url(/assets/images/home/formbgmb.jpg)] lg:bg-bottom lg:bg-cover bg-cover bg-no-repeat lg:px-0 px-5'>

            <div className="max-w-7xl m-auto grid lg:grid-cols-2 grid-cols-1 lg:gap-20 gap-10 justify-between lg:items-start items-center">

                <div className="text-white">
                    <div className="flex flex-wrap gap-x-10 items-center justify-center">
                        <Image width={130} height={100} src="/assets/images/home/white-logos/cadd.png" alt="Fashion" title="Fashion"/>
                        <Image width={130} height={100} src="/assets/images/home/white-logos/livewire.png" alt="Fashion" title="Fashion"/>
                        <Image width={140} height={100} src="/assets/images/home/white-logos/dreamzone.png" alt="Fashion" title="Fashion"/>
                    </div>
                    <hr className="mt-4"/>
                    <p className="lg:text-[28px] text-xl font-bold mt-10 md:w-[90%] lg:leading-9 leading-8"><span className="!font-thin block">Whether you&apos;re an experienced entrepreneur or a first-time investor,</span> our diverse portfolio of franchises provides the support, resources, and expertise you need to succeed.</p>
                </div>


                {/* Form */}
                <div className="bg-white p-8 rounded-lg lg:w-[80%] !ml-0" id="form">
                    <EnquiryForm brand_id={brand} state={state} city={city}/>

                </div>
                {/* Form */}
                
           
            </div>

        </div>
    </>
  );
};

export default FormSection;