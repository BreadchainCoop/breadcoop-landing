import { useQuery } from "@tanstack/react-query";

// The Solidarity Fund app serves these stats for both sites, so each number
// has one source. Override with NEXT_PUBLIC_FUND_STATS_URL to test against a
// deploy preview.
const STATS_URL =
	process.env.NEXT_PUBLIC_FUND_STATS_URL || "https://fund.bread.coop/api/stats";

export type BreadStats = {
	/** Unique addresses that have baked BREAD. */
	supporters: number | null;
	/** Total BREAD (= USD) distributed to projects since launch. */
	distributed: number | null;
	/** BREAD in existence (total supply). */
	breadSupply: number | null;
};

/** Solidarity Fund stats from fund.bread.coop. A field is null if unavailable. */
export const useBreadStats = () => {
	return useQuery({
		queryKey: ["bread-stats"],
		queryFn: async (): Promise<BreadStats> => {
			const res = await fetch(STATS_URL);
			if (!res.ok) throw new Error(`Stats responded ${res.status}`);
			return res.json();
		},
	});
};

/**
 * Formats a stat, or returns `fallback` once loading has finished without a
 * value (request failed or the source was unavailable), or "..." while loading.
 */
export const statText = (
	value: number | null | undefined,
	settled: boolean,
	format: (n: number) => string,
	fallback: string
) => (typeof value === "number" ? format(value) : settled ? fallback : "...");
