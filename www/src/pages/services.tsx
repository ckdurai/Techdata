import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/services/Hero";
import ContentSection from "@/containers/services/content-section";
import SofwareSection from "@/containers/services/software-section";
import LetsConnect from "@/containers/services/lets-connect";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Services"
        description="Services"
        canonical="/services/"
      />
      <LayOut>
        <Hero/>
        <ContentSection/>
        <SofwareSection/>
        <LetsConnect/>
      </LayOut>
    </>
  );
};

export default Home;
