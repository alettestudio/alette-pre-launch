import { getStore } from "@netlify/blobs";

const STARTING_COUNT = 119;

export default async (req) => {
  const store = getStore("waitlist-counter");

  if (req.method === "GET") {
    let count = await store.get("count", { type: "text" });
    if (count === null) {
      count = String(STARTING_COUNT);
      await store.set("count", count);
    }
    return new Response(JSON.stringify({ count: parseInt(count, 10) }), {
      headers: { "Content-Type": "application/json" },
    });
  }

  if (req.method === "POST") {
    let count = await store.get("count", { type: "text" });
    let n = count === null ? STARTING_COUNT : parseInt(count, 10);
    n += 1;
    await store.set("count", String(n));
    return new Response(JSON.stringify({ count: n }), {
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: "/api/count",
};
