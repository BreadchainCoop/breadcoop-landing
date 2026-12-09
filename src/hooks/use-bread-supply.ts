import { useQuery } from "@tanstack/react-query";

/** BREAD in existence (its total supply), read on-chain. */
export const useBreadSupply = () => {
	return useQuery({
		queryKey: ["bread-supply"],
		queryFn: async () => {
			const res = await fetch("/api/bread-supply");
			if (!res.ok) throw new Error(`bread-supply responded ${res.status}`);
			return ((await res.json()) as { value: number }).value;
		},
	});
};
