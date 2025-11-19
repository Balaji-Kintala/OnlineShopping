
var express = require('express');
var {getMongoData} = require('./common/dbutil');
var router = express.Router();
var jwt = require('jsonwebtoken');

/* GET home page. */
router.get('/', function(req, res, next) { 
    console.log("--------------GET PRODUCT DETAILS getting srverd from process " + process.pid);
    var userPassedJwtToken = req.headers['authorization'] ? req.headers['authorization'] : '';
    userPassedJwtToken = userPassedJwtToken.replace('Bearer ', '');
   
    try {
        jwt.verify(userPassedJwtToken, process.env.JWT_SECRET, (err, data) => {
            if (data && data.accountId) {
                // Authorized user
                var productDetails = [];
                getMongoData(req.query, 'productDetails', 'findWithFilter').then((response) => {
                    
                    res.send(JSON.stringify(response));
                }).catch(() => {
                    res.send(JSON.stringify({msg: 'Error while getting product details'}));
                }); 
            } else {
                res.send(JSON.stringify({msg: 'Unauthorized Access'}));
            }
        });           
    } catch (e) {
        console.log("e");
        console.log(e);
        res.send(JSON.stringify({msg: 'Error while getting product details'}));
    }
});

module.exports = router;