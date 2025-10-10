import DesignProcess from "../components/whatWeOffer/designProcess";
import OfferHero from "../components/whatWeOffer/offerHero";
import Quote from "../components/whatWeOffer/quote";
import WhatWeOffer from "../components/whatWeOffer/weOffer";
import ServicePage from "./ServicePage";

export default function WeOffer() {
  return (
    <>
      <OfferHero />
      <WhatWeOffer />
      <DesignProcess />
      <ServicePage />
      <Quote />
    </>
  );
}
