import React from 'react';
import LayOut from "@/containers/layout/LayOut";
import Hero from "@/containers/wheretobuy/Hero";
import FilterForm from "@/containers/wheretobuy/form-section";
import MapSection from "@/containers/wheretobuy/map-section";
import RightPartner from "@/containers/wheretobuy/right-partner";
import SeoHead from "@/components/SeoHead";

const Home: React.FC = () => {
  return (
    <>

      <SeoHead
        title="Where to buy"
        description="Where to buy"
        canonical="/wheretobuy/"
      />
      <LayOut>
        <Hero/>
        <FilterForm/>
        <MapSection/>
        <RightPartner/>
      </LayOut>
    </>
  );
};

export default Home;
