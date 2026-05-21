import { Router, type IRouter } from "express";
import { count } from "drizzle-orm";
import { db, resourcesTable, newsTable, researchTable, trainingTable } from "@workspace/db";
import { GetPlatformStatsResponse, GetFeaturedContentResponse } from "@workspace/api-zod";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res): Promise<void> => {
  const [[resourceCount], [newsCount], [trainingCount], [featuredCount]] = await Promise.all([
    db.select({ count: count() }).from(resourcesTable),
    db.select({ count: count() }).from(newsTable),
    db.select({ count: count() }).from(trainingTable),
    db.select({ count: count() }).from(resourcesTable).where(eq(resourcesTable.featured, true)),
  ]);

  res.json(GetPlatformStatsResponse.parse({
    totalResources: resourceCount.count,
    totalMembers: 847,
    countriesReached: 11,
    totalTrainingPrograms: trainingCount.count,
    totalNewsItems: newsCount.count,
    featuredResourcesCount: featuredCount.count,
  }));
});

router.get("/featured", async (_req, res): Promise<void> => {
  const [featuredResources, latestNews, upcomingEvents, featuredTraining] = await Promise.all([
    db
      .select()
      .from(resourcesTable)
      .where(eq(resourcesTable.featured, true))
      .orderBy(desc(resourcesTable.createdAt))
      .limit(3),
    db
      .select()
      .from(newsTable)
      .where(eq(newsTable.type, "news"))
      .orderBy(desc(newsTable.publishedAt))
      .limit(3),
    db
      .select()
      .from(newsTable)
      .where(eq(newsTable.type, "event"))
      .orderBy(desc(newsTable.publishedAt))
      .limit(3),
    db
      .select()
      .from(trainingTable)
      .where(eq(trainingTable.enrollmentOpen, true))
      .orderBy(desc(trainingTable.createdAt))
      .limit(3),
  ]);

  res.json(GetFeaturedContentResponse.parse({
    featuredResources: featuredResources.map(r => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    })),
    latestNews: latestNews.map(n => ({ ...n, publishedAt: n.publishedAt.toISOString() })),
    upcomingEvents: upcomingEvents.map(n => ({ ...n, publishedAt: n.publishedAt.toISOString() })),
    featuredTraining,
  }));
});

export default router;
