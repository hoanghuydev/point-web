import cron from 'node-cron';
import removeTask from './remove-task.cron';

cron.schedule('0 0 * * *', removeTask);
