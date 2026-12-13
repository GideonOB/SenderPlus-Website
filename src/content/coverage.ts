export const coverageRoadmap = [
  {
    region: "Greater Accra",
    status: "planned-launch",
    label: "Planned launch",
    timing: "2027",
    color: "bg-sender-blue",
    description: "Sender+ plans to begin with pickups and deliveries within Greater Accra.",
    map: "/maps/greater-accra-districts.svg",
    height: 1055,
    alt: "Greater Accra’s 29 assemblies, with Accra and Tema marked and central Accra enlarged.",
  },
  {
    region: "Ashanti",
    status: "planned-next",
    label: "Next planned expansion",
    timing: undefined,
    color: "bg-sender-red",
    description: "Ashanti is the next region on Sender+’s expansion roadmap.",
    map: "/maps/ashanti-districts.svg",
    height: 1360,
    alt: "Ashanti’s 43 assemblies, with an enlarged view of Kumasi and neighbouring municipalities.",
  },
] as const;

export const regions = [
  "Ahafo", "Ashanti", "Bono", "Bono East", "Central", "Eastern", "Greater Accra",
  "North East", "Northern", "Oti", "Savannah", "Upper East", "Upper West",
  "Volta", "Western", "Western North",
];
