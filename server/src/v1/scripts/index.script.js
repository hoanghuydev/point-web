import createDefaultAdmin from './create-admin.script.js';

class Script {
    static instance;

    constructor() {
        if (Script.instance) {
            return Script.instance;
        }
        Script.instance = this;
    }

    async execute() {
        await createDefaultAdmin();
    }
}

export default new Script();
