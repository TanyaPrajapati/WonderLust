const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderLust";

main()
  .then(() => console.log("connected to db"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const dataWithOwner= initData.data.map((obj) => ({
    ...obj,
    owner: "69086dff7dc33bb3400b7a52",
  }));

  await Listing.insertMany(dataWithOwner);
  console.log("data was initialised");
};

initDB();
