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
  "venus-factor": "https://877f80xhczbx9tfso94q0l9uek.hop.clickbank.net",
  "java-burn": "https://808a939bcyf15k0eegh28foxfd.hop.clickbank.net",
  "liv-pure": "https://0775c1yihzm15m38siqtwd5v0w.hop.clickbank.net"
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
