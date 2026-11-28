// 6
// (after the morgan import):
var mongoose = require('mongoose');
//Add the MongoDB connection code below the require statements
// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

