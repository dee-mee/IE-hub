import { Router, type IRouter } from "express";
import { eq, and, sql } from "drizzle-orm";
import { db, resourcesTable } from "@workspace/db";
import {
  ListResourcesQueryParams,
  ListResourcesResponse,
  GetResourceParams,
  GetResourceResponse,
  CreateResourceBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/resources", async (req, res): Promise<void> => {
  const query = ListResourcesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const conditions = [];
  if (query.data.category) {
    conditions.push(eq(resourcesTable.category, query.data.category));
  }
  if (query.data.language) {
    conditions.push(eq(resourcesTable.language, query.data.language));
  }
  if (query.data.country) {
    conditions.push(eq(resourcesTable.country, query.data.country));
  }
  if (query.data.featured !== undefined) {
    conditions.push(eq(resourcesTable.featured, query.data.featured));
  }

  const resources = await db
    .select()
    .from(resourcesTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(resourcesTable.createdAt);

  res.json(ListResourcesResponse.parse(resources.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }))));
});

router.post("/resources", async (req, res): Promise<void> => {
  const parsed = CreateResourceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [resource] = await db.insert(resourcesTable).values({
    ...parsed.data,
    featured: parsed.data.featured ?? false,
    tags: parsed.data.tags ?? [],
  }).returning();

  res.status(201).json(GetResourceResponse.parse({
    ...resource,
    createdAt: resource.createdAt.toISOString(),
  }));
});

router.get("/resources/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetResourceParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [resource] = await db
    .select()
    .from(resourcesTable)
    .where(eq(resourcesTable.id, params.data.id));

  if (!resource) {
    res.status(404).json({ error: "Resource not found" });
    return;
  }

  // Increment download count
  await db
    .update(resourcesTable)
    .set({ downloadCount: sql`${resourcesTable.downloadCount} + 1` })
    .where(eq(resourcesTable.id, params.data.id));

  res.json(GetResourceResponse.parse({
    ...resource,
    createdAt: resource.createdAt.toISOString(),
  }));
});

export default router;
