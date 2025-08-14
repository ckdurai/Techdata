import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/home/Hero";
import DatechSolutions from "@/containers/home/what-we";
import ExploreAdvantage from "@/containers/home/explore-advantage";
import Stats from "@/containers/home/stats";
import NewsEvents from "@/containers/home/news-and-events";
import GetTouch from "@/containers/home/get-touch";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  
  //const { title, description, heroImage, features } = getIndexResponse();

  return (
    <>

      <SeoHead
        title="Techdata"
        description="Your official Distributor for Trimble Sketchup Products."
        canonical="/index/"
      />
      <LayOut>
        <Hero/>
        <DatechSolutions/>
        <ExploreAdvantage/>
        <Stats/>
        <NewsEvents/>
        <GetTouch/>
      </LayOut>
    </>
  );
};

export default Home;
