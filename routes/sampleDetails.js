var express = require('express');
var router = express.Router();

/* GET home page. */
router.post('/', function(req, res, next) {
    
    var data = {name: "Sample Details", description: "This is a sample details page."};
    res.send(JSON.stringify(data));
});

module.exports = router;
