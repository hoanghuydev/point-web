import authRouter from './auth.route';
import taskRouter from './task.route';
import taskAssignmentRouter from './task-assignment.route';
import userRouter from './user.route';
import testRouter from './test.route';
import rewardRouter from './reward.route';
import taskReviewRouter from './task-review.route';
import statsRouter from './stats.route';
import telegramRoutes from './telegram.route';
import advertisementRouter from './advertisement.route';
import transactionRouter from './transaction.route';
function route(app) {
    app.use('/api/v1/auth', authRouter);
    app.use('/api/v1/task', taskRouter);
    app.use('/api/v1/task-assignment', taskAssignmentRouter);
    app.use('/api/v1/user', userRouter);
    app.use('/api/v1/test', testRouter);
    app.use('/api/v1/reward', rewardRouter);
    app.use('/api/v1/task-review', taskReviewRouter);
    app.use('/api/v1/stats', statsRouter);
    app.use('/api/v1/telegram', telegramRoutes);
    app.use('/api/v1/ads', advertisementRouter);
    app.use('/api/v1/transaction', transactionRouter);

    app.use('/', (req, res) => {
        res.send('Server is running');
    });
}
export default route;
