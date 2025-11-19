const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB_URL);

var dbUtilobj = {
    getMongoData(userInput = {}, collectionName, queryType = 'find') {
        return getMongoConnection(userInput, collectionName, queryType);
    }
}

async function getMongoConnection(userInput, collectionName, queryType) {
    console.log(userInput);
    // Use connect method to connect to the server
    await client.connect();
    const db = client.db(process.env.Mongo_DataBase_Name);
    const collection = db.collection(collectionName);

    if (queryType == 'find') {
        return collection.find(userInput).toArray();  
    } else if (queryType == 'insert') {
        console.log('userInput')
        console.log(userInput)
        return collection.insertOne(userInput);  
    } else if (queryType == 'findWithFilter') {
        var requestQuery = {};
        if (userInput.selectedCategories) {
            requestQuery = {category: {$in: userInput.selectedCategories}};
        }
        if (userInput.priceRange) {
            requestQuery.price ={$lt: parseInt(userInput.priceRange)};
        }
        return collection.find(requestQuery).toArray();     
    }
}

module.exports = dbUtilobj;
