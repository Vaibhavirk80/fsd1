// 6
// (after the morgan import):
var mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

//7,8
var mongoose = require('mongoose');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));
var app = express();
