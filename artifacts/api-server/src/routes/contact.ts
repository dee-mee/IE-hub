import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  req.log.info({ name: parsed.data.name, subject: parsed.data.subject }, "Contact form submitted");

  res.json(SubmitContactResponse.parse({
    success: true,
    message: "Thank you for your message. We will get back to you within 2-3 business days.",
  }));
});

export default router;
