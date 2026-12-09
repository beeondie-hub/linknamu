import { MongoClient, type Collection } from "mongodb";

export type ClickDoc = {
  _id: string; // 링크 id
  count: number;
  updatedAt: Date;
};

// 개발 모드에서 파일이 바뀔 때마다 연결이 새로 생기지 않도록 전역에 보관
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인)");
  }
  if (!globalForMongo._mongoClientPromise) {
    // 연결 실패 시 5초 안에 포기하고, 실패한 연결은 버려서 다음 요청 때 다시 시도
    globalForMongo._mongoClientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
      .connect()
      .catch((err) => {
        globalForMongo._mongoClientPromise = undefined;
        throw err;
      });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  const dbName = process.env.MONGODB_DB || "linknamu";
  return client.db(dbName).collection<ClickDoc>("clicks");
}
