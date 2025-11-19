console.log("app.js is intialized/executed");
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var { Server } = require("socket.io");
var http = require("http");
const cors = require('cors');
require('dotenv').config();
var cluster = require('cluster');
var indexRouter = require('./routes');
var usersRouter = require('./routes/users');
var validateUserCredentialsRouter = require("./routes/validateUserCredentials");
var productDetailsRouter = require("./routes/getProductDetails");
var newUserSignupRouter = require("./routes/newUserSignup");
var addNewProductRouter = require("./routes/addNewProduct");
var counterRouter = require("./routes/getCounter");
var uploadResource = require("./routes/uploadResource");
var sessionRouter = require("./routes/getSessionInfo");
var signoutRouter = require("./routes/signoutSession");
var sampleDetailsRouter = require("./routes/sampleDetails");
var generateNewTokenRouter = require("./routes/generateNewToken");
const { connect } = require('http2');
var os = require('os');
var server;
var app = express();


const corsOptions = {
        origin: ['http://localhost:8081'], // Replace with your frontend's origin
        methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
        allowedHeaders: ['Content-Type', 'Authorization'], // Allowed request headers
        credentials: true // Allow sending of cookies/authentication headers
    };
app.use(cors(corsOptions));


server = http.createServer(app);
server.listen(process.env.PORT, () => {
    console.log(`server is listening at ${process.env.PORT}`);
});

app.set('trust proxy', 1) // trust first proxy
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 }
}));

var totalSubscribers = 0;
const io = new Server(server);
io.on('connection', (socket) => {

  console.log(socket.id + " user connected");

  totalSubscribers++;
  console.log("Total no. of current connections -> " + totalSubscribers);

  socket.on('disconnect', () => {
    totalSubscribers--;
    console.log('user disconnected');
    console.log("Total no. of current connections -> " + totalSubscribers);
  });

  socket.on("userSendMsg", (data) => { // subscribing to event from client side
    console.log("message received at server side " + data);
    socket.broadcast.emit("receiveUsermsg", data); // ony publish to all other clients except sender
  });

});

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/userdetails/validate', validateUserCredentialsRouter);
app.use("/get/productDetails", productDetailsRouter);
app.use("/new/userSignup", newUserSignupRouter);
app.use("/add/new/product", addNewProductRouter);
app.use("/counter/info", counterRouter);
app.use("/upload/resource", uploadResource);
app.use("/get/sessionInfo", sessionRouter);
app.use("/signout/session", signoutRouter);
app.use("/sample/details", sampleDetailsRouter);
app.use('/generate/newToken', generateNewTokenRouter);

app.get("/productDetails", (req, res) => {
    res.sendFile(__dirname + "/templates/productViewPage.html");
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
