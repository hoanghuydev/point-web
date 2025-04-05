import express from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import statsController from '../controllers/stats.controller';
const statsRouter = express.Router();

statsRouter.get(
    '/home',
    authMiddleware.hasRole(ROLES.SETTLEMENT_AGENT, ROLES.POINT_AGENT),
    statsController.getHomePageStats
);

export default statsRouter;
