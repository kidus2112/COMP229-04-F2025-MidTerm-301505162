require('dotenv').config()
const mongoose = require('mongoose');
let ConnectionString = "mongodb+srv://kida_mule:Kidus.m2112!@clustertrial01.4gpweb9.mongodb.net/?retryWrites=true&w=majority&appName=ClusterTrial01"

module.exports = function(){

    mongoose.connect(ConnectionString);

    let mongodb = mongoose.connection;

    mongodb.on('error', console.error.bind(console, 'Connection Error: '));
    mongodb.once('open', ()=>{
        console.log('====> Connected to MongoDB.');
    })

    return mongodb;
}