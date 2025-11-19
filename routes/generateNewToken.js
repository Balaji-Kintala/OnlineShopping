var express = require('express');
var router = express.Router();

var jwt = require('jsonwebtoken');

/* GET home page. */
router.get('/', function(req, res, next) {
    var userPassedJwtToken = req.headers['authorization'] ? req.headers['authorization'] : '';
    try {
        userPassedJwtToken = userPassedJwtToken.replace('Bearer ', '');
        jwt.verify(userPassedJwtToken, process.env.JWT_SECRET, (err, data) => {
            delete data.iat;
            delete data.exp;
            console.log("data");
            console.log(data);
            var token = jwt.sign(data, process.env.JWT_SECRET, { expiresIn: '20s'});
            res.send(JSON.stringify({token: token}));
        });
    } catch(err) {
        console.log('err');
        console.log(err);
    }
     
});

module.exports = router;
