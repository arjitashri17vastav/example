export async function GET() {
  const res = await fetch("https://dev.to/api/articles?tag=hackathon");
  const data = await res.json();

  const hackathons = data.slice(0, 10).map((item: any) => ({
    id: item.id,
    name: item.title,
    date: item.published_at,
    platform: "Dev.to",
    url: item.url,
  }));

  return Response.json(hackathons);
}