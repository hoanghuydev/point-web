import authRouter from './auth.route';
import taskRouter from './task.route';
import taskAssignmentRouter from './task-assignment.route';
import userRouter from './user.route';
import taskReviewRouter from './task-review.route';
function route(app) {
    app.use('/api/v1/auth', authRouter);
    app.use('/api/v1/task', taskRouter);
    app.use('/api/v1/task-assignment', taskAssignmentRouter);
    app.use('/api/v1/user', userRouter);
    app.use('/api/v1/task-review', taskReviewRouter);
    app.use('/', (req, res) => {
        res.send('Server is running');
    });
}
export default route;
