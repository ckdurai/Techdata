import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/home/Hero";
import WhatWe from "@/containers/home/what-we";
import WhatNext from "@/containers/home/what-next";
import Industries from "@/containers/home/industries";
import SmartSolutions from "@/containers/home/smart-solutions";
import CaseStudy from "@/containers/home/case-study";
import LetsConnect from "@/containers/home/lets-connect";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Transforming businesses with intelligent software and expert consulting."
        description="CAD | CAE | IT | AI-Driven Project & Consulting Solutions."
        canonical="/index/"
      />
      <LayOut>
        <Hero/>
        <WhatWe/>
        <WhatNext/>
        <Industries/>
        <SmartSolutions/>
        <CaseStudy/>
        <LetsConnect/>
      </LayOut>
    </>
  );
};

export default Home;
