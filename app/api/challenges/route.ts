export async function GET() {
  const res = await fetch("https://dev.to/api/articles?tag=programming");
  const data = await res.json();

  const challenges = data.slice(0, 10).map((item: any) => ({
    id: item.id,
    title: item.title,
    start_date: item.published_at,
    end_date: item.published_at,
    platform: "Dev.to",
    url: item.url,
  }));

  return Response.json(challenges);
}