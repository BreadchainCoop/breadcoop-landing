import { unstable_cache } from "next/cache";

// Read straight from Gnosis Chain with plain JSON-RPC calls.
const RPC_URL = process.env.GNOSIS_RPC_URL || "https://rpc.gnosischain.com";

const BREAD_ADDRESS = "0xa555d5344f6FB6c65da19e403Cb4c1eC4a1a5Ee3";
const YIELD_DISTRIBUTOR_ADDRESS = "0xeE95A62b749d8a2520E0128D9b3aCa241269024b";
// Block the BREAD token was deployed at; there are no logs before it.
const BREAD_DEPLOY_BLOCK = "0x1f52e24"; // 32842788

// keccak256("YieldDistributed(uint256,uint256,uint256[])")
const YIELD_DISTRIBUTED_TOPIC =
	"0x55e2b5d29dcbc85ecdd3693bcf2d9822f9ca49d32c11c9c64e2a3f707bff23d7";
// totalSupply()
const TOTAL_SUPPLY_SELECTOR = "0x18160ddd";

const WEI_PER_BREAD = BigInt(10) ** BigInt(18);

async function rpc<T>(method: string, params: unknown[]): Promise<T> {
	const res = await fetch(RPC_URL, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
		cache: "no-store",
	});
	if (!res.ok) throw new Error(`${method} responded ${res.status}`);
	const body = (await res.json()) as { result?: T; error?: { message: string } };
	if (body.error || body.result === undefined) {
		throw new Error(`${method} failed: ${body.error?.message ?? "no result"}`);
	}
	return body.result;
}

// BREAD is 1:1 with USD, so whole BREAD is shown as USD.
const toWholeBread = (wei: bigint) => Number(wei / WEI_PER_BREAD);

/**
 * Total BREAD paid out to projects since launch: the sum of `yield` over
 * every YieldDistributed event on the distributor. Payouts happen monthly,
 * so an hourly refresh is plenty. Errors aren't cached.
 */
export const getTotalDistributed = unstable_cache(
	async () => {
		const logs = await rpc<Array<{ data: string }>>("eth_getLogs", [
			{
				address: YIELD_DISTRIBUTOR_ADDRESS,
				topics: [YIELD_DISTRIBUTED_TOPIC],
				fromBlock: BREAD_DEPLOY_BLOCK,
				toBlock: "latest",
			},
		]);
		// `yield` is the first 32-byte word of each event's data.
		const total = logs.reduce(
			(sum, log) => sum + BigInt(log.data.slice(0, 66)),
			BigInt(0)
		);
		return toWholeBread(total);
	},
	["bread-total-distributed"],
	{ revalidate: 3600 }
);

/** BREAD in existence (its total supply), refreshed every 5 minutes. */
export const getBreadSupply = unstable_cache(
	async () => {
		const supply = await rpc<string>("eth_call", [
			{ to: BREAD_ADDRESS, data: TOTAL_SUPPLY_SELECTOR },
			"latest",
		]);
		return toWholeBread(BigInt(supply));
	},
	["bread-supply"],
	{ revalidate: 300 }
);
