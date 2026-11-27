const mongoose = require('mongoose');

async function connectDb(link) {
    return mongoose.connect(link);
}

module.exports = connectDb;