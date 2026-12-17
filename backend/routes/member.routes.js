import {Router} from "express";
import * as membersController from "../controllers/member.controller.js";

const router = Router();
router.get("/members", membersController.getMembers);
router.get("/members/:id", membersController.getMemberByID);
router.post("/members", membersController.createMember);
router.put("/members/:id", membersController.updateMember);
router.delete("/members/:id", membersController.deleteMember);

export default router;