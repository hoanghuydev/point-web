import authRouter from './auth.route';
import taskRouter from './task.route';
function route(app) {
    app.use('/api/v1/auth', authRouter);
    app.use('/api/v1/task', taskRouter);
}
export default route;
