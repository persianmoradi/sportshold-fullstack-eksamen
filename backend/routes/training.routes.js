import {Router} from "express";
import * as trainingsController from "../controllers/training.controller.js";

const router = Router();
router.get("/trainings", trainingsController.getTrainings);
router.get("/trainings/:id", trainingsController.getTrainingByID);
router.post("/trainings", trainingsController.createTraining);
router.put("/trainings/:id", trainingsController.updateTraining);
router.delete("/trainings/:id", trainingsController.deleteTraining);

export default router;