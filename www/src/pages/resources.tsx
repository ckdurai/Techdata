import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/resources/Hero";
import CardSection from "@/containers/resources/card-section";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Resources"
        description="Resources"
        canonical="/wheretobuy/"
      />
      <LayOut>
        <Hero/>
        <CardSection/>
      </LayOut>
    </>
  );
};

export default Home;
