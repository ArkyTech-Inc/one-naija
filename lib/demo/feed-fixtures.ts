export type DemoFeedFixture = {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
};

export const DEMO_FEED_FIXTURES: readonly DemoFeedFixture[] = [
  {
    id: "demo-road-maintenance",
    title: "Sample road maintenance report",
    category: "Roads",
    status: "Simulated: under review",
    description:
      "Fictional example showing how a community report could appear. It does not describe a verified local issue.",
  },
  {
    id: "demo-water-supply",
    title: "Sample water supply report",
    category: "Water",
    status: "Simulated: acknowledged",
    description:
      "Fictional example showing a report update. No authority has received or acknowledged this item.",
  },
  {
    id: "demo-waste-collection",
    title: "Sample waste collection report",
    category: "Waste",
    status: "Simulated: submitted",
    description:
      "Fictional example included to demonstrate the feed layout. It is not a real report.",
  },
];
