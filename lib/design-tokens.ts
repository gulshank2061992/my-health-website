export const colors = {
  navy: "#1B2A3D",
  ink: "#243044",
  paper: "#FAF7F2",
  sage: "#5C6B53",
  terracotta: "#A64E32",
  card: "#F1E8DC",
  cream: "#FFFDF8"
};

export const affiliateLink = "YOUR_AFFILIATE_LINK_HERE";

export const affiliateProductLinks = {
  "venus-factor": "https://01fe34-7d3bq3y5qfjzo9x8lb9.hop.clickbank.net",
  "java-burn": "https://de5469yf56dxcl2hbnc6wbsl41.hop.clickbank.net",
  "liv-pure": "https://d7ed7c1c40l00tbawnzg5d5xe4.hop.clickbank.net"
} as const;

export function getAffiliateProductLink(slug: string): string {
  return (
    affiliateProductLinks[slug as keyof typeof affiliateProductLinks] ?? affiliateLink
  );
}

export const site = {
  name: "The Heal Beacon",
  shortName: "The Heal Beacon",
  monogram: "HB",
  url: "https://thehealbeacon.com",
  supportEmail: "hello@thehealbeacon.com",
  ogImage: "/media/og-home.png",
  description:
    "Evidence-informed weight-loss guidance for women over 40.",
  affiliateLink
};
