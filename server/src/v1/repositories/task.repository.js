import task from '../models/task';
import AbstractRepository from './abstract.repository';

class TaskRepository extends AbstractRepository {
    constructor() {
        super(task);
    }
}

export default new TaskRepository();
