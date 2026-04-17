const express = require("express");
const http = require("http");
const {Server} = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*", //any port will be accepted
    }
});

io.on("connection", (socket)=> {
    console.log("User connected :", socket.id);

    socket.on("send_message", (data) => {
        socket.broadcast.emit("receive_message", data);
    }); //user A sends data -> everyone except user A will get the message

    socket.on("typing", (data) => {
        socket.broadcast.emit("show_typing", data);
    });

    socket.on("disconnect", ()=>{
        console.log("User disconnected: ", socket.id);
    });
});

server.listen(3001, () => {
    console.log("Server running on port 3001")
});



