import React, { useState } from "react";
import Image from "next/image";

const cardsData = [
  {
    id: 0,
    number: "01",
    title: "Software Licensing & Custom Solutions",
    imgSrc: "/assets/images/solutions/icons/01.png",
    description:
      "We offer a curated portfolio of leading engineering software from trusted global brands—including CAD, CAM, CAE, BIM, EPPM and PLM tools. But we don’t stop at delivery we configure, customise, and integrate them into your workflow for real results.",
  },
  {
    id: 1,
    number: "02",
    title: "Implementation & Process Consulting",
    imgSrc: "/assets/images/solutions/icons/02.png",
    description: "Get expert-led deployment and seamless integration tailored to your project needs. Whether you’re setting up BIM workflows, simulation pipelines, or smart manufacturing cells, our consultants ensure your tools work for you—efficiently.",
  },
  {
    id: 2,
    number: "03",
    title: "Digital Engineering & DevOps",
    imgSrc: "/assets/images/solutions/icons/03.png",
    description: "Engineering is going digital. So are we. We support cloud-native deployment, CI/CD pipelines, microservices architecture, and DevOps best practices—bridging the gap between product design and scalable delivery.",
  },
  {
    id: 3,
    number: "04",
    title: "Workforce Productivity & Development",
    imgSrc: "/assets/images/solutions/icons/04.png",
    description: "Equip your teams with practical, industry-ready skills. Our structured learning paths, customised curriculum, and certification programs ensure effective skill adoption and lasting expertise.",
  },
  {
    id: 4,
    number: "05",
    title: "Technical Documentation & Support",
    imgSrc: "/assets/images/solutions/icons/05.png",
    description: "Need user manuals, onboarding guides, or advanced troubleshooting? Our documentation and tech support teams deliver world-class clarity—so your users stay productive and confident.",
  },
  {
    id: 5,
    alwaysActive: true,
    title:
      "“We turn engineering <span class='font-bold text-[#e21e23]'>ambition into impact</span>—with expert consulting, precision integration, and scalable digital solutions built to accelerate your industry’s transformation.”",
  },
];

export default function HoverCards() {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto grid lg:grid-cols-3 grid-cols-1 gap-6 lg:mt-16 mt-10 lg:px-0 px-6">
      {cardsData.map(
        ({ id, number, title, imgSrc, description, alwaysActive }) => {
          const isActive = alwaysActive ? true : activeCard === id;

          return (
            <div
              key={id}
              className={`rounded-t-lg transition-colors ${
                alwaysActive
                  ? "bg-transparent cursor-default"
                  : isActive
                  ? "bg-[#dfefff] cursor-pointer"
                  : "bg-white hover:bg-[#dfefff] cursor-pointer"
              }`}
              onMouseEnter={() => !alwaysActive && setActiveCard(id)}
            >
              <div className="relative p-7">
                {!alwaysActive && (
                  <>
                    <div className="flex gap-5 items-center">
                      <p className="text-2xl">{number}</p>
                      <p className="border-b border-[#e42125] w-full"></p>
                    </div>

                    <Image
                      className="my-5"
                      src={imgSrc}
                      width={80}
                      height={100}
                      alt=""
                      priority={id === 0}
                    />
                  </>
                )}

                <h2
                  className={`text-2xl font-semibold ${
                    alwaysActive ? "italic" : ""
                  }`}
                  dangerouslySetInnerHTML={{ __html: title.replace(/\n/g, "<br/>") }}
                />

                {description && (
                  <div
                    className={`pt-2 rounded-b-lg transition-opacity duration-300 ${
                      isActive
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    } ${alwaysActive ? "bg-transparent italic" : "bg-[#dfefff]"}`}
                  >
                    <p
                      className={`${
                        alwaysActive ? "italic text-gray-700" : "text-gray-700"
                      }`}
                    >
                      {description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        }
      )}
    </div>
  );
}
