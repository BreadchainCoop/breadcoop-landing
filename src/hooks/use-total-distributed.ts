import { useQuery } from "@tanstack/react-query";

/** Total BREAD (= USD) distributed to projects since launch, read on-chain. */
export const useTotalDistributed = () => {
	return useQuery({
		queryKey: ["total-distributed"],
		queryFn: async () => {
			const res = await fetch("/api/total-distributed");
			if (!res.ok) throw new Error(`total-distributed responded ${res.status}`);
			return ((await res.json()) as { value: number }).value;
		},
	});
};
