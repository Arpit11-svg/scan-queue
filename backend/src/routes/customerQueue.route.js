import Router from "express";
import {joinQueue, getQueuePosition, leaveQueue, markOnTheWay} from "../controllers/customerQueue.controller.js";

const router = Router();

router.post("/:businessId/join-queue", joinQueue);
router.get("/status/:publicToken", getQueuePosition);
router.patch("/:publicToken/leave", leaveQueue);
router.patch("/:publicToken/on-the-way", markOnTheWay);

export default router;