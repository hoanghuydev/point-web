import express from "express";
import authMiddleware from "../middlewares/auth.middleware";
import ROLES from "../configs/constant/role.constant";
import taskAssigmentController from "../controllers/task-assigment.controller";

const taskAssignmentRouter = express.Router();

taskAssignmentRouter.post(
    "/:id",
    authMiddleware.hasRole(ROLES.COLLABORATOR, ROLES.SETTLEMENT_COLLABORATOR),
    taskAssigmentController.takeTask
)

export default taskAssignmentRouter;