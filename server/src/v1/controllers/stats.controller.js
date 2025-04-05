import statsService from '../services/stats.service';

class StatsController {
    async getHomePageStats(req, res) {
        const stats = await statsService.homePageStats(req.user);
        res.status(200).json({
            err: 0,
            mes: 'Get stats successfully',
            data: stats,
        });
    }
}
export default new StatsController();
