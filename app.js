//4
var apiRouter = require('./routes/api');
//Step 2: Find the existing route mounting statements. Add the third line below them:
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api', apiRouter);
//Important: Do not place app.use('/api', apiRouter) above var app = express().
    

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
