const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    name:String,
    age:Number,
    createdBy:mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("Patient",PatientSchema);