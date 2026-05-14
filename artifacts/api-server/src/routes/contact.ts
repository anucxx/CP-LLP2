import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  req.log.info({ email: parsed.data.email, subject: parsed.data.subject }, "Contact form submitted");

  res.json(
    SubmitContactResponse.parse({
      success: true,
      message: "Thank you for your inquiry. We will respond within 1-2 business days.",
    })
  );
});

export default router;
