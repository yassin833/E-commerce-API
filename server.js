require("dotenv").config();
const PORT = process.env.PORT || 3000;
const mongoURI = process.env.MONGO_URI;
const {connectDB} = require("./config/config");
const app = require("./app");

const startServer = async () => {
    await connectDB();
    
    app.listen(PORT, () => console.log("server is running"));
}

startServer();