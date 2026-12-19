import { SmartFunnelClient } from "@/components/SmartFunnelClient";

export default async function SmartFunnelPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ name?: string; target?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const fallbackName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const businessName = sp.name || fallbackName;
  const targetUrl =
    sp.target ||
    `https://www.google.com/search?q=${encodeURIComponent(`${businessName} Google Reviews`)}`;

  return <SmartFunnelClient businessName={businessName} targetUrl={targetUrl} />;
}
