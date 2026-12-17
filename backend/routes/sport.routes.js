import {Router} from "express";
import * as sportsController from "../controllers/sport.controller.js";

const router = Router();
router.get("/sports", sportsController.getSports);
router.get("/sports/:id", sportsController.getSportByID);
router.post("/sports", sportsController.createSport);
router.put("/sports/:id", sportsController.updateSport);
router.delete("/sports/:id", sportsController.deleteSport);

export default router;