require("dotenv").config();
const PORT = process.env.PORT || 3000;
const {connectDB} = require("./db/connectDB.js");
const app = require("./app.js");

const startServer = async () => {
    await connectDB();
    
    app.listen(PORT, () => console.log("server is running"));
}

startServer();