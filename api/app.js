var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");

// var indexRouter = require("./routes/index");
var salesRouter = require("./routes/sales");
var ordersRouter = require("./routes/order");

const mongodb = require("mongodb");

var app = express();

const MongoClient = mongodb.MongoClient;

MongoClient.connect(
    "mongodb+srv://eneko:1234@cluster0.nvanm.mongodb.net/myFirstDatabase?retryWrites=true&w=majority",
    function (err, client) {
        if (err !== undefined) {
            console.log("hey", err);
        } else {
            app.locals.db = client.db("Data");
        }
    }
);

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");
app.use(cors());

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// app.use("/", indexRouter);
app.use("/order", ordersRouter);
app.use("/sales", salesRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
    next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render("error");
});

module.exports = app;