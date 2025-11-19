var express = require('express');
var router = express.Router();
var {getMongoData} = require('./common/dbutil');
const bcrypt = require('bcrypt');


/* POST home page. */
router.post('/', function(req, res, next) {
    console.log("------------------NEW USER SIGNUP getting srverd from process " + process.pid);
    var resObj = {};
    
    

    getMongoData({accountId: req.body.accountId}, 'accountDetails').then((response) => { 
        if (response.length) {
            resObj.msg = 'User with same id already exists, Please try with different one';
            resObj.error = true;
            // res.writeHead(400, {"content-type": 'text/plain'});
            res.send(JSON.stringify(resObj));
        } else {
            bcrypt.hash(req.body.password, 5, function(err, hash) {
                req.body.password = hash;
                getMongoData(req.body, 'accountDetails', 'insert').then((response) => { 
                    console.log(response);
                    resObj.msg = 'Success';
                    res.send(JSON.stringify(resObj));
                });
            });
        }
    });

});

module.exports = router;
