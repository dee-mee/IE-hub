import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, newsTable } from "@workspace/db";
import {
  ListNewsQueryParams,
  ListNewsResponse,
  GetNewsItemParams,
  GetNewsItemResponse,
  CreateNewsItemBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/news", async (req, res): Promise<void> => {
  const query = ListNewsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const conditions = [];
  if (query.data.type) {
    conditions.push(eq(newsTable.type, query.data.type));
  }
  if (query.data.featured !== undefined) {
    conditions.push(eq(newsTable.featured, query.data.featured));
  }

  const items = await db
    .select()
    .from(newsTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(newsTable.publishedAt);

  res.json(ListNewsResponse.parse(items.map(item => ({
    ...item,
    publishedAt: item.publishedAt.toISOString(),
  }))));
});

router.post("/news", async (req, res): Promise<void> => {
  const parsed = CreateNewsItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [item] = await db.insert(newsTable).values({
    ...parsed.data,
    featured: parsed.data.featured ?? false,
  }).returning();

  res.status(201).json(GetNewsItemResponse.parse({
    ...item,
    publishedAt: item.publishedAt.toISOString(),
  }));
});

router.get("/news/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetNewsItemParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [item] = await db
    .select()
    .from(newsTable)
    .where(eq(newsTable.id, params.data.id));

  if (!item) {
    res.status(404).json({ error: "News item not found" });
    return;
  }

  res.json(GetNewsItemResponse.parse({
    ...item,
    publishedAt: item.publishedAt.toISOString(),
  }));
});

export default router;
