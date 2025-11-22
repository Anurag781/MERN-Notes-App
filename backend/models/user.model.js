const mongoose = require('mongoose');
const schema = mongoose.Schema;

const userSchema = new schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cretedOn : { type: Date, default: new Date().getTime() },
});

module.exports = mongoose.model('User', userSchema);