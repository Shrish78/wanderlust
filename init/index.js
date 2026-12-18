const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("mongoose connected");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(mongo_url);
}

const initDB = async () => {
    await Listing.deleteMany({});
    
    // Yahan apne database ke kisi valid User ki _id paste karein:
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6b11685322bfdb885c0830f1", 
    }));

    await Listing.insertMany(initData.data);
    console.log("data was initialised");
};

initDB();
