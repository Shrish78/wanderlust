require("dotenv").config();
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const dbUrl = process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("mongoose connected to Atlas");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(dbUrl);
}

const initDB = async () => {
    const existingUser = await User.findOne({});
    if (!existingUser) {
        console.log("ERROR: Pehle website par jakar Sign Up karke ek user banayein!");
        mongoose.connection.close();
        return;
    }

    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: existingUser._id,
        category: obj.category || "Trending",
    }));

    await Listing.insertMany(initData.data);
    console.log("data was initialised in Atlas!");
    mongoose.connection.close();
};

initDB();
