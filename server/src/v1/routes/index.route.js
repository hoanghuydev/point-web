import authRouter from './auth.route';
import taskRouter from './task.route';
import taskAssignmentRouter from './task-assignment.route';
import userRouter from './user.route';
function route(app) {
    app.use('/api/v1/auth', authRouter);
    app.use('/api/v1/task', taskRouter);
    app.use('/api/v1/task-assignment', taskAssignmentRouter);
    app.use('/api/v1/user', userRouter);
}
export default route;
