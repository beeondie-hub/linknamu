import { NextResponse } from "next/server";
import { isTracked, profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const validIds = new Set(profile.links.filter(isTracked).map((l) => l.id));

// 링크 클릭 1회 기록: POST { id: "github" }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }

  // 프로필에 등록된 링크만 집계 (임의 값으로 DB가 채워지는 것 방지)
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    await clicks.updateOne(
      { _id: id },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[click] 기록 실패:", err);
    return NextResponse.json({ error: "기록 실패" }, { status: 500 });
  }
}
