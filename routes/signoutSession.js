var express = require('express');
const session = require('express-session');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    console.log("------------------SIGNOUT SESSION getting srverd from process " + process.pid);
    req.session.destroy();
    res.send(JSON.stringify({msg: 'Session Ended'}));
});

module.exports = router;
