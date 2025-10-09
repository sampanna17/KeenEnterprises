import Tools from "../components/tools-tips/designTools";
import ExpertTipsGuides from "../components/tools-tips/guide";
import { GeometricHero } from "../components/tools-tips/hero";
import DesignProcess from "../components/whatWeOffer/designProcess";
import OfferHero from "../components/whatWeOffer/offerHero";
import Quote from "../components/whatWeOffer/quote";
import WhatWeOffer from "../components/whatWeOffer/weOffer";


export default function ToolsAndTips() {
  return (
    <>
    <GeometricHero />
    <Tools />
    <ExpertTipsGuides />
    <DesignProcess />
    <Quote />
    </>
  );
}
