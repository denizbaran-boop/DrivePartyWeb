// Universal links for the DriveParty iOS app: https://www.driveparty.online/live/<token>
// opens the app straight away when it is installed (live trip sharing).
// Served as JSON, without a redirect, as Apple requires.

const APP_ID = "9GC497KFKP.com.deniz.baran.driveparty";

const association = {
  applinks: {
    details: [
      {
        appIDs: [APP_ID],
        components: [{ "/": "/live/*", comment: "Live trip sharing invites" }],
      },
    ],
  },
};

export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(association), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
