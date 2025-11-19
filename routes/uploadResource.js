var express = require('express');
var router = express.Router();
var multer = require("multer");
var path = require("path");
let file_path = '';
const storage = multer.diskStorage({
    destination: function(req, file, callback) {
        callback(null, './public/images/products');
    },
    // By default, multer removes file extensions so let's add them back
    filename: function(req, file, callback) { 
        file_path = "product_" + Date.now() + path.extname(file.originalname);
        callback(null, file_path);
    }
});

var upload = multer({ storage: storage}).single('prodImage');

router.post('/', function(req, res, next) {

    console.log(req.header);
    let resobj = {msg: 'Success'};

    upload(req, res, function(err) {
        if (err) {
            resobj.msg = "ERROR";
        } else {
            resobj.file_path = '/images/products/' + file_path;
            resobj.msg = 'success';
        }
        res.send(JSON.stringify(resobj));
    });
});

module.exports = router;
