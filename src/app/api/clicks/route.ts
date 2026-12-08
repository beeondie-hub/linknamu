import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// 링크별 클릭 수 조회: GET /api/clicks
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find().toArray();
    const counts = new Map(docs.map((d) => [d._id, d.count]));

    return NextResponse.json(
      profile.links.map((l) => ({
        id: l.id,
        title: l.title,
        count: counts.get(l.id) ?? 0,
      })),
    );
  } catch (err) {
    console.error("[clicks] 조회 실패:", err);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}
