import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/product/Hero";
import VideoSection from "@/containers/product/video-section";
import SketchupAdvantage from "@/containers/product/sketchup-advantage";
import SketchupPlan from "@/containers/product/sketchup-plan";
import Modelling from "@/containers/product/modelling";
import SketchupProducts from "@/containers/product/sketchup-products";
import BestChoice from "@/containers/product/best-choice";
import GetTouch from "@/containers/product/get-touch";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Product"
        description="Product"
        canonical="/product/"
      />
      <LayOut>
        <Hero/>
        <VideoSection/>
        <SketchupAdvantage/>
        <SketchupPlan/>
        <Modelling/>
        <SketchupProducts/>
        <BestChoice/>
        <GetTouch/>
      </LayOut>
    </>
  );
};

export default Home;
