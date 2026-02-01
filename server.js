
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./config/db");
const chatSocket = require("./sockets/chatSocket");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

chatSocket(io);

app.use("/api/messages", require("./routes/messageRoutes"));

server.listen(5000, () => console.log("Server running on port 5000"));
