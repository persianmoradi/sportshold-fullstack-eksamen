import {Router} from "express";
import * as teamsController from "../controllers/team.controller.js";

const router = Router();
router.get("/teams", teamsController.getTeams);
router.get("/teams/:id", teamsController.getTeamByID);

router.get("/teams/:id/eligible-members", teamsController.getEligibleMembers);

router.post("/teams", teamsController.createTeam);
router.put("/teams/:id", teamsController.updateTeam);
router.delete("/teams/:id", teamsController.deleteTeam);

export default router;