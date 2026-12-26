export async function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const body = client
    ? `google.com, ${client}, DIRECT, f08c47fec0942fa0`
    : "# Set NEXT_PUBLIC_ADSENSE_CLIENT (e.g. ca-pub-XXXXXXXXXXXXXXXX) to generate a valid ads.txt";
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
