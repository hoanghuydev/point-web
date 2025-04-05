import statsService from '../services/stats.service';

class StatsController {
    async getHomePageStats(req, res, next) {
        try {
            const stats = await statsService.homePageStats(req.user);
            res.status(200).json({
                err: 0,
                mes: 'Get stats successfully',
                data: stats,
            });
        } catch (error) {
            next(error);
        }
    }
}
export default new StatsController();
