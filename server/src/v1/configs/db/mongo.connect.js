const mongoose = require('mongoose');
const { Schema } = mongoose;
const dotenv = require('dotenv');
dotenv.config();
async function connet() {
    try {
        await mongoose.connect(process.env.MONGODB_URL, {
            dbName: 'mission_web',
        });
        console.log('Connnet to mongodb successfully');
    } catch (error) {
        console.log('Failed to connect');
    }
}
module.exports = { connet };
