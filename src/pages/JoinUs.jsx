
import Join from "../components/join/join_foot";
import JoinHero from "../components/join/join_hero";
import LookingFor from "../components/join/looking";
import Offer from "../components/join/offer";
import WhyWork from "../components/join/why_work";

export default function JobListing() {
  return (
    <>
      <JoinHero />
      <WhyWork />
      <Offer />
      <LookingFor />
      <Join />
    </>
  );
}
