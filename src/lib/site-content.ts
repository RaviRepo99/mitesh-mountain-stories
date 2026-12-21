import campImg from "@/assets/card-camp.jpg";
import ridgeImg from "@/assets/card-ridge.jpg";
import summitImg from "@/assets/card-summit.jpg";
import trekImg from "@/assets/card-trek.jpg";
import filmImg from "@/assets/feature-film.jpg";
import guideImg from "@/assets/feature-guide.jpg";
import icefallImg from "@/assets/feature-icefall.jpg";

export const navItems = [
  { label: "About", to: "/about" },
  { label: "Guiding", to: "/guiding" },
  { label: "Trek Experiences", to: "/projects" },
  { label: "Speaking", to: "/speaking" },
  { label: "Enquire", to: "/enquire" },
] as const;

export const expeditions = [
  {
    title: "8000m Peaks",
    text: "The highest mountains on earth, climbed with a team built around you.",
    image: summitImg,
    alt: "Snow-covered Himalayan summit at dawn",
  },
  {
    title: "Technical Ridges",
    text: "Exposed, committing lines for climbers ready to sharpen their craft.",
    image: ridgeImg,
    alt: "Two roped climbers on a narrow snow ridge",
  },
  {
    title: "High Passes",
    text: "Long days on quiet trails, crossing the great passes on foot.",
    image: trekImg,
    alt: "Stone trail with prayer flags above a green valley",
  },
  {
    title: "First Expeditions",
    text: "A first taste of altitude, with every detail of camp life taken care of.",
    image: campImg,
    alt: "Glowing tents at base camp at dusk",
  },
] as const;

export const approach = [
  {
    title: "One guide, one climber",
    text: "Your guide climbs beside you from the first step to the last, never a rope-length away.",
  },
  {
    title: "Patient acclimatisation",
    text: "Schedules shaped around how your body adapts, not around a fixed calendar.",
  },
  {
    title: "Safety first",
    text: "Clear turnaround rules, weather support and a plan for every stage of the climb.",
  },
  {
    title: "Training",
    text: "A preparation plan that builds the fitness and rope skills the mountain will ask for.",
  },
] as const;

export const journal = [
  {
    tag: "Field notes",
    title: "How a season on the mountain is planned, month by month",
    image: icefallImg,
    alt: "Climbers crossing a ladder in an icefall",
  },
  {
    tag: "Guiding",
    title: "Why we climb one-to-one, and what it changes on summit day",
    image: guideImg,
    alt: "Guide checking a climber's harness on a snow slope",
  },
  {
    tag: "Behind the lens",
    title: "Carrying a camera above the clouds: lessons from a film crew",
    image: filmImg,
    alt: "Camera operator filming mountains at sunset",
  },
] as const;
