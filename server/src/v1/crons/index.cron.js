import cron from 'node-cron';
import removeTask from './remove-task.cron';

class Cron {
    static instance;

    constructor() {
        if (Cron.instance) {
            return Cron.instance;
        }
        Cron.instance = this;
    }

    schedule() {
        console.log('schedule cron job started');
        cron.schedule('0 0 * * *', removeTask);
        console.log('schedule cron job finished');
    }
}

export default new Cron();
