import { PORTFOLIO_URL, servicesMarkdown } from "@/data/services";

// Generated from src/data/services.ts so it can't drift from the Services page.
export const dynamic = "force-static";

const body = `# Bread Cooperative

> A worker-owned software development cooperative building tools for financial solidarity. We build software and smart contracts, community finance infrastructure, and websites, mobile apps and content, and we offer advisory, education and support. We also run the $BREAD engine and Solidarity Fund.

## Pages

- [Home](https://bread.coop/): Bread Cooperative — financial tools today, solidarity forever.
- [Services](https://bread.coop/services): What we build for clients, how we work, and what it costs. Each category and service below has its own link on the page.
- [Solidarity Fund](https://bread.coop/solidarity-fund): Bake $BREAD, generate yield, and vote to direct it to member projects.
- [Stacks](https://bread.coop/stacks): Onchain savings circles (ROSCAs) for trusted groups.

${servicesMarkdown()}

## Docs & apps

- [Documentation](https://docs.bread.coop): Manifesto, $BREAD token, voting power, and member-project guides.
- [Portfolio](${PORTFOLIO_URL}): Case studies of what we've built, for clients and in-house.
- [Solidarity Fund app](https://fund.bread.coop): The live Solidarity Fund application.
- [Stacks app](https://stacks.bread.coop): The live Stacks application.
- [$BREAD on Gnosisscan](https://gnosisscan.io/token/0xa555d5344f6FB6c65da19e403Cb4c1eC4a1a5Ee3): Onchain data for the $BREAD token (supply, holders, transfers).

## Community

- [GitHub](https://github.com/BreadchainCoop)
- [X / Twitter](https://x.com/breadcoop)
- [Farcaster](https://farcaster.xyz/~/channel/cryptoleft)
- [Discord](https://discord.com/invite/zmNqsHRHDa)
- [Newsletter](https://paragraph.com/@breadcoop)
`;

export function GET() {
	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
