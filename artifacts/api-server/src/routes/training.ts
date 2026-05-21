import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, trainingTable, modulesTable, lessonsTable, enrollmentsTable } from "@workspace/db";
import {
  ListTrainingResponse,
  GetTrainingParams,
  GetTrainingResponse,
  EnrollInTrainingParams,
  EnrollInTrainingBody,
  ListTrainingLessonsParams,
  ListTrainingLessonsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/training", async (_req, res): Promise<void> => {
  const items = await db
    .select()
    .from(trainingTable)
    .orderBy(trainingTable.createdAt);

  res.json(ListTrainingResponse.parse(items));
});

router.get("/training/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetTrainingParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [item] = await db
    .select()
    .from(trainingTable)
    .where(eq(trainingTable.id, params.data.id));

  if (!item) {
    res.status(404).json({ error: "Training program not found" });
    return;
  }

  // Fetch modules for this training
  const modules = await db
    .select()
    .from(modulesTable)
    .where(eq(modulesTable.trainingId, item.id))
    .orderBy(modulesTable.order);

  res.json(GetTrainingResponse.parse({
    ...item,
    modules: modules.map(m => ({ ...m, lessons: [] }))
  }));
});

router.post("/training/:id/enroll", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = EnrollInTrainingParams.safeParse({ id: parseInt(rawId, 10) });
  const body = EnrollInTrainingBody.safeParse(req.body);

  if (!params.success || !body.success) {
    res.status(400).json({ error: params.success ? body.error?.message : params.error.message });
    return;
  }

  const [enrollment] = await db.insert(enrollmentsTable).values({
    trainingId: params.data.id,
    userId: body.data.userId,
    status: "active",
  }).returning();

  res.status(201).json({
    ...enrollment,
    enrolledAt: enrollment.enrolledAt.toISOString(),
  });
});

router.get("/training/:id/lessons", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = ListTrainingLessonsParams.safeParse({ id: parseInt(rawId, 10) });

  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const modules = await db
    .select()
    .from(modulesTable)
    .where(eq(modulesTable.trainingId, params.data.id))
    .orderBy(modulesTable.order);

  const result = await Promise.all(modules.map(async (m) => {
    const lessons = await db
      .select()
      .from(lessonsTable)
      .where(eq(lessonsTable.moduleId, m.id))
      .orderBy(lessonsTable.order);
    
    return {
      ...m,
      lessons
    };
  }));

  res.json(ListTrainingLessonsResponse.parse(result));
});

export default router;
