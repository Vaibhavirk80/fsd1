#for models, exp6
var mongoose = require('mongoose');
 
// Define Student Schema
var studentSchema = new mongoose.Schema({
    name: String,
    usn: String,
    email: String,
    age: Number
});
 
// Create Student Model
var Student = mongoose.model('Student', studentSchema);
 
module.exports = Student;
