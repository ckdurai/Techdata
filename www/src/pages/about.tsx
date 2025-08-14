import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/about/Hero";
import EngineeringExcellence from "@/containers/about/engineering-excellence";
import AwardRecognitions from "@/containers/about/award-recognitions";
import Reconnect from "@/containers/about/reconnect";
import RequestCall from "@/containers/about/request-call";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="About"
        description="About"
        canonical="/about/"
      />
      <LayOut>
        <Hero/>
        <EngineeringExcellence/>
        <AwardRecognitions/>
        <Reconnect/>
        <RequestCall/>
      </LayOut>
    </>
  );
};

export default Home;
