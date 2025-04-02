import authRouter from './auth.route';
import taskRouter from './task.route';
import taskAssignmentRouter from './task-assignment.route';
import userRouter from './user.route';
import testRouter from './test.route';
import rewardRouter from './reward.route';
function route(app) {
    app.use('/api/v1/auth', authRouter);
    app.use('/api/v1/task', taskRouter);
    app.use('/api/v1/task-assignment', taskAssignmentRouter);
    app.use('/api/v1/user', userRouter);
    app.use('/api/v1/test', testRouter);
    app.use('/api/v1/reward', rewardRouter)
}
export default route;
