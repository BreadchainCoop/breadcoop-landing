import { NextResponse } from "next/server";
import { getBreadSupply } from "@/lib/bread-stats";

// Read on request (cached in @/lib/bread-stats), not at build time.
export const dynamic = "force-dynamic";

export async function GET() {
	try {
		return NextResponse.json({ value: await getBreadSupply() });
	} catch (error) {
		console.error("Failed to read BREAD stats from Gnosis", error);
		return NextResponse.json(
			{ error: "Failed to read on-chain data" },
			{ status: 502 }
		);
	}
}
