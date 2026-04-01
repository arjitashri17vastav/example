export async function GET() {
  const res = await fetch("https://remotive.com/api/remote-jobs");
  const data = await res.json();

  const internships = data.jobs
    .slice(0, 20)
    .map((job: any) => ({
      id: job.id,
      name: job.title,
      duration: "Not specified",
      type: job.job_type,
      url: job.url,
    }));

  return Response.json(internships);
}