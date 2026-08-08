const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const initData = require("./data.js");

const MONGO_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/YatraStay";

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    try {
        await main();
        console.log(" Connected to DB ");

        await Listing.deleteMany({});

        // Find an existing user or create a default demo user
        let ownerUser = await User.findOne({});
        if (!ownerUser) {
            ownerUser = new User({ email: "demo@yatrastay.com", username: "demouser" });
            ownerUser = await User.register(ownerUser, "demopassword");
            console.log(" Created demo user for seeding.");
        }

        initData.data = initData.data.map((obj) => ({ ...obj, owner: ownerUser._id }));
        await Listing.insertMany(initData.data);
        console.log(" Data was initialized successfully.");
    } catch (err) {
        console.error(" Error initializing database: ", err);
    } finally {
        mongoose.connection.close();
    }
};

initDB();