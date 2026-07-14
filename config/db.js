const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
async function connectDb() {
  try {
    const model = await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDb connected successfully");
  } catch (error) {
    console.error(error);
    console.error(error.stack);
    process.exit(1);
  }
}
module.exports = connectDb;
