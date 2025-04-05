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
        cron.schedule('0 0 * * *', removeTask);
    }
}

export default new Cron();
