//yaha pe pehle database ko khali kiya hai or usme data insert kiya hai or initdb ko call kiya hai.


const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const { init } = require("../models/review.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data.map((obj)=>({
    ...obj,
    owner: "6999485945facc540d83afa4" 
  }))
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
