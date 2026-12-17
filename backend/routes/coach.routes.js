import {Router} from "express";
import * as coachesController from "../controllers/coach.controller.js";

const router = Router();
router.get("/coaches", coachesController.getCoaches);
router.get("/coaches/:id", coachesController.getCoachByID);
router.post("/coaches", coachesController.createCoach);
router.put("/coaches/:id", coachesController.updateCoach);
router.delete("/coaches/:id", coachesController.deleteCoach);

export default router;