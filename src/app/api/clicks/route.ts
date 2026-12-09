import { NextResponse } from "next/server";
import { isTracked, profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export type ClickCounts = Record<string, number>;

// 모든 링크의 클릭 수를 한 번에 조회: GET /api/clicks → { "github": 42, "blog": 3, ... }
export async function GET() {
  try {
    const ids = profile.links.filter(isTracked).map((l) => l.id);
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: ids } }).toArray();
    const found = new Map(docs.map((d) => [d._id, d.count]));

    const counts: ClickCounts = Object.fromEntries(ids.map((id) => [id, found.get(id) ?? 0]));
    return NextResponse.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[clicks] 조회 실패:", err);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}
