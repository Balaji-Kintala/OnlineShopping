var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    console.log("GET SESSION INFO getting srverd from process " + process.pid);
    res.send(JSON.stringify({session: req.session}));
});

module.exports = router;
