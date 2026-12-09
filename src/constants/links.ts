export const LINKS = {
	contributorForm:
		"https://docs.google.com/forms/d/e/1FAIpQLSfOWubPChHH14LpV4GwgXrrot0Smqd1rmypN4MEULdw7n1o4g/viewform",
	dashboard: "https://gnosisscan.io/token/0xa555d5344f6FB6c65da19e403Cb4c1eC4a1a5Ee3",
	discord: "https://discord.com/invite/zmNqsHRHDa",
	docs: "https://docs.bread.coop",
	docsBreadToken: "https://docs.bread.coop/about/bread-token",
	docsManifesto: "https://docs.bread.coop/manifesto",
	docsHowToBecomeAMemberProject:
		"https://docs.bread.coop/organization/operational-annex/#eligibility",
	docsVotingPower: "https://docs.bread.coop/voting-power",
	farcaster: "https://farcaster.xyz/~/channel/cryptoleft",
	giveth: "https://giveth.io/project/breadchain-cooperative",
	github: "http://github.com/BreadchainCoop",
	linkedin: "https://www.linkedin.com/company/bread-cooperative//",
	newsletter: "http://paragraph.com/@breadcoop",
	openCollective: "https://opencollective.com/bread-cooperative",
	postCapitalistIdea: "https://form.typeform.com/to/opwqWG8j",
	projectApplicationForm: "https://docs.bread.coop/organization/operational-annex/#member-projects",
	services: "/services",
	servicesForm: "https://form.typeform.com/to/b4X4t0yp",
	solidarityFund: "https://fund.bread.coop",
	sourdoughSystems: "https://www.sourdough.systems/",
	stacks: "https://stacks.bread.coop",
	twitter: "https://x.com/breadcoop",
	youtube: "https://www.youtube.com/@BreadCooperative/",
} as const;

export type LinkKey = keyof typeof LINKS;
