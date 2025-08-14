import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/solutions/Hero";
import DomainSpecific from "@/containers/solutions/domain-specific";
import CoreCapabilities from "@/containers/solutions/core-capabilities";
import Industries from "@/containers/solutions/industries";
import ExpertGuidance from "@/containers/solutions/expert-guidance";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Solutions"
        description="Solutions"
        canonical="/solutions/"
      />
      <LayOut>
        <Hero/>
        <DomainSpecific/>
        <CoreCapabilities/>
        <Industries/>
        <ExpertGuidance/>
      </LayOut>
    </>
  );
};

export default Home;
