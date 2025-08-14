import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/support/Hero";
import TechnicalSupport from "@/containers/support/technical-support";
import AIStrip from "@/containers/support/ai-strip";
import CompetenceBuilding from "@/containers/support/competence-building";
import ExpertGuidance from "@/containers/support/expert-guidance";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Support"
        description="Support"
        canonical="/support/"
      />
      <LayOut>
        <Hero/>
        <TechnicalSupport/>
        <AIStrip/>
        <CompetenceBuilding/>
        <ExpertGuidance/>
      </LayOut>
    </>
  );
};

export default Home;
