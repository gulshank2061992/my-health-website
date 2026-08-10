import { NextResponse } from "next/server";
import { affiliateLink, affiliateProductLinks } from "@/lib/design-tokens";

// Affiliate hop links are never hardcoded. Each offer maps to an environment
// variable so links can be rotated without code changes and no secret is committed.
function offerUrl(offer: string): string {
  switch (offer) {
    case "venus-factor":
      return process.env.AFFILIATE_VENUS_FACTOR_URL ?? affiliateProductLinks["venus-factor"];
    case "java-burn":
      return process.env.AFFILIATE_JAVA_BURN_URL ?? affiliateProductLinks["java-burn"];
    case "liv-pure":
      return process.env.AFFILIATE_LIV_PURE_URL ?? affiliateProductLinks["liv-pure"];
    default:
      return affiliateLink;
  }
}

// Dynamic so the redirect is resolved per request and reads env at runtime.
export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ offer: string }> }
) {
  const { offer } = await params;
  const destination = offerUrl(offer);

  return NextResponse.redirect(destination, 302);
}
