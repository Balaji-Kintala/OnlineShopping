var express = require("express");
var router = express.Router();
var {getMongoData} = require('./common/dbutil');
var bcrypt = require("bcrypt");
var jwt = require('jsonwebtoken');

router.post('/', (req, res) => {
    console.log("----------------------Validate user credentials getting srverd from process " + process.pid);
    var responseObj = {};
    getMongoData({accountId: req.body.accountId}, 'accountDetails').then((dbData) => {
        bcrypt.compare(req.body.password, dbData[0].password, function(err, valid) {
            var token = jwt.sign(req.body, process.env.JWT_SECRET, { expiresIn: '10m'});
            if (valid) {
                req.session.accountId = req.body.accountId;
                req.session.isUserLoggedIn = true;
                responseObj.msg = 'Success';
                responseObj.token = token;
            } else {
                responseObj.msg = 'Error';
            }
            res.send(JSON.stringify(responseObj));
        });
    }).catch((err) => {
        console.log(err);
        console.log("error")
    }).finally(() => {
        
    })
});

module.exports = router;