const mongoose = require('mongoose');
const { TASK_STATUS, TASK_TYPE } = require('../configs/constant/task.constant');
//Task Schema
const TaskSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        type: { type: String, enum: Object.values(TASK_TYPE), required: true },
        points: { type: Number, required: true },
        status: {
            type: String,
            enum: Object.values(TASK_STATUS),
            default: TASK_STATUS.PENDING,
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        completionDetails: { type: String },
        completionDate: { type: Date },
    },
    { timestamps: true }
);
module.exports = mongoose.model('Task', TaskSchema);
