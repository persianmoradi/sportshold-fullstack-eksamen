import {Router} from "express";
import * as facilitiesController from "../controllers/facility.controller.js";

const router = Router();
router.get("/facilities", facilitiesController.getFacilities);
router.get("/facilities/:id", facilitiesController.getFacilityByID);
router.post("/facilities", facilitiesController.createFacility);
router.put("/facilities/:id", facilitiesController.updateFacility);
router.delete("/facilities/:id", facilitiesController.deleteFacility);

export default router;