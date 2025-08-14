import { ArrowUpRight } from 'lucide-react';

const CompetenceBuilding = () => {

  return (
    <>
      <div className='bg-[#dfefff] bg-cover no-repeat bg-center lg:py-20 py-10'>
        <div className='max-w-7xl m-auto lg:px-0 px-5'>

            <h2 className="lg:text-5xl text-3xl"><span className="font-bold text-[#e42127]">Competence Building</span> & Technical Support</h2>          

            <p className="mt-7 text-xl font-semibold">Building Future-Ready Talent. Delivering End-to-End Support</p>

            <p className="mt-7 text-lg font-normal">At CADD Centre Software Solutions, we help professionals, organisations, and teams stay competitive in today’s rapidly evolving engineering and technology landscape. Our Workforce Productivity Enablement and Support offerings are designed to go beyond basic training — integrating AI, automation, and domain-specific expertise to ensure sustained productivity and business success.</p>

            <h3 className="mt-10 lg:text-3xl text-2xl text-[#2c3e50] font-semibold">5 Pillars of Future-Ready Training Excellence</h3>


            <div className="grid lg:grid-cols-3 grid-cols-1 gap-5 mt-10 items-center">
                
                
                {/* 01 */}
                <div className="bg-white p-10 lg:mt-0 mt-5">
                    <div className="flex justify-between">
                        <p className='text-4xl font-semibold text-[#e42127]'>01</p>
                        <ArrowUpRight className='text-[#e42127] w-10 h-10'/>
                    </div>
                    <h4 className='text-[#0c241a] font-bold mt-5 lg:text-2xl text-xl'>Proven Training Excellence</h4>
                    <p className='mt-2 text-md'>Over three decades of skill development across core engineering, IT, project management, and creative design. domains.</p>
                </div>
                {/* 01 */}

                {/* 02 */}
                <div className="bg-white p-10 lg:mt-0 mt-5">
                    <div className="flex justify-between">
                        <p className='text-4xl font-semibold text-[#e42127]'>02</p>
                        <ArrowUpRight className='text-[#e42127] w-10 h-10'/>
                    </div>
                    <h4 className='text-[#0c241a] font-bold mt-5 lg:text-2xl text-xl'>Domain-Specific Learning</h4>
                    <p className='mt-2 text-md'>Customised programs for Civil, Mechanical, Architecture, Electrical, Aerospace, IT, and Project Management professionals.</p>
                </div>
                {/* 01 */}

                {/* 01 */}
                <div className="bg-white p-10 lg:mt-0 mt-5">
                    <div className="flex justify-between">
                        <p className='text-4xl font-semibold text-[#e42127]'>03</p>
                        <ArrowUpRight className='text-[#e42127] w-10 h-10'/>
                    </div>
                    <h4 className='text-[#0c241a] font-bold mt-5 lg:text-2xl text-xl'>AI-Integrated Curriculum</h4>
                    <p className='mt-2 text-md'>AI-driven design, predictive maintenance, smart scheduling, and tool integration with Python, MATLAB, IoT, and simulations.</p>
                </div>
                {/* 01 */}

                {/* 01 */}
                <div className="bg-white p-10 lg:mt-0 mt-5">
                    <div className="flex justify-between">
                        <p className='text-4xl font-semibold text-[#e42127]'>04</p>
                        <ArrowUpRight className='text-[#e42127] w-10 h-10'/>
                    </div>
                    <h4 className='text-[#0c241a] font-bold mt-5 lg:text-2xl text-xl'>Certification-Ready Tracks</h4>
                    <p className='mt-2 text-md'>Industry-recognised online certifications to boost employability through secure testing portals.</p>
                </div>
                {/* 01 */}

                {/* 01 */}
                <div className="bg-white p-10 lg:mt-0 mt-5">
                    <div className="flex justify-between">
                        <p className='text-4xl font-semibold text-[#e42127]'>05</p>
                        <ArrowUpRight className='text-[#e42127] w-10 h-10'/>
                    </div>
                    <h4 className='text-[#0c241a] font-bold mt-5 lg:text-2xl text-xl'>Institutional Partnerships</h4>
                    <p className='mt-2 text-md'>Programs aligned with NEP, national skill missions, and academic-government development goals.</p>
                </div>
                {/* 01 */}

                {/* 01 */}
                <div className="p-10 lg:mt-0 mt-5">
                    <p className='lg:text-3xl text-2xl font-normal italic text-[#2c3e50] leading-10'><span className='text-[#e42127] font-semibold'>Empower</span> your future with skills that shape tomorrow.</p>                    
                </div>
                {/* 01 */}



            </div>



        </div>
      </div>
    </>
  );
};

export default CompetenceBuilding;