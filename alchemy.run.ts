import * as Alchemy from "alchemy";
import * as Cloudflare from "alchemy/Cloudflare";
import * as Effect from "effect/Effect";

const domains = [
  "rusteastcoast.com",
  "www.rusteastcoast.com",
  "rusteastcoast.org",
  "www.rusteastcoast.org",
] as const;
const destination = "https://linktr.ee/RustEastCoast";

export default Alchemy.Stack(
  "RustEastCoast",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const redirectWorker = yield* Cloudflare.Worker("Redirect", {
      name: "rusteastcoast-redirect",
      main: "./src/redirect.ts",
      domain: [...domains],
      url: false,
      compatibility: {
        date: "2026-06-03",
      },
      observability: {
        enabled: true,
        logs: {
          enabled: true,
          invocationLogs: true,
        },
      },
    });

    return {
      domains: redirectWorker.domains,
      redirectsTo: destination,
    };
  }),
);
