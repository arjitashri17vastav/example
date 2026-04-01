export async function GET() {
  try {
    let finalData: any[] = [];

    try {
      const cfRes = await fetch("https://codeforces.com/api/contest.list");
      const cfJson = await cfRes.json();

      if (cfJson.status === "OK") {
        const cfData = cfJson.result
          .filter((c: any) => c.phase === "BEFORE" || c.phase === "FINISHED")
          .slice(0, 8)
          .map((c: any) => ({
            name: c.name,
            site: "Codeforces",
            start_time: new Date(c.startTimeSeconds * 1000).toISOString(),
            end_time: new Date(
              (c.startTimeSeconds + c.durationSeconds) * 1000
            ).toISOString(),
            url: "https://codeforces.com/contests",
          }));

        finalData = [...finalData, ...cfData];
      }
    } catch (err) {
      console.log("Codeforces failed");
    }

    
    try {
      const kRes = await fetch("https://kontests.net/api/v1/all");
      const kData = await kRes.json();

      if (Array.isArray(kData)) {
        const lc = kData
          .filter((c: any) => c.site === "LeetCode")
          .slice(0, 2);

        finalData = [...finalData, ...lc];
      }
    } catch (err) {
      console.log("LeetCode API failed");
    }

    return Response.json(finalData);

  } catch (error) {
    return Response.json([]);
  }
}