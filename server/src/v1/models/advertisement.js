const mongoose = require('mongoose');
//Advertisement Schema
const AdvertisementSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        imageUrl: { type: String, required: true },
        imageId: { type: String, required: true },
        url: { type: String, required: true },
        priority: { type: Number, default: 10, min: 1, max: 100 },
        deletedAt: { type: Date, default: null },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    { timestamps: true },
);
module.exports = mongoose.model('Advertisement', AdvertisementSchema);
