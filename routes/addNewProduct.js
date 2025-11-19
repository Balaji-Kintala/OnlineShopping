var express = require('express');
var router = express.Router();
var {getMongoData} = require('./common/dbutil');

router.post('/', function(req, res, next) {
    var productData = req.body;
    console.log("productData")
    console.log(productData)
    getMongoData(productData, 'productDetails', 'insert').then((response) => {
        res.send(JSON.stringify(response));
    }).catch(() => {
        res.send(JSON.stringify({msg: 'Error while getting product details'}));
    });    
});

module.exports = router;
