import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, researchTable } from "@workspace/db";
import {
  ListResearchQueryParams,
  ListResearchResponse,
  GetResearchParams,
  GetResearchResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/research", async (req, res): Promise<void> => {
  const query = ListResearchQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const items = await db
    .select()
    .from(researchTable)
    .where(query.data.type ? eq(researchTable.type, query.data.type) : undefined)
    .orderBy(researchTable.publishedAt);

  res.json(ListResearchResponse.parse(items.map(item => ({
    ...item,
    publishedAt: item.publishedAt.toISOString(),
  }))));
});

router.get("/research/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetResearchParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [item] = await db
    .select()
    .from(researchTable)
    .where(eq(researchTable.id, params.data.id));

  if (!item) {
    res.status(404).json({ error: "Research item not found" });
    return;
  }

  res.json(GetResearchResponse.parse({
    ...item,
    publishedAt: item.publishedAt.toISOString(),
  }));
});

export default router;
