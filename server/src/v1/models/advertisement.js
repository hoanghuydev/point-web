const mongoose = require('mongoose');
//Advertisement Schema
const AdvertisementSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        imageUrl: { type: String, required: true},
        imageId: {type: String, required: true},
        isActive: { type: Boolean, default: true },
        url: {type: String},
        priority: {type: Number, default: 10},
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    { timestamps: true }
);
module.exports = mongoose.model('Advertisement', AdvertisementSchema);
