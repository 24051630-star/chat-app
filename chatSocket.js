
const Message = require("../models/Message");

module.exports = (io) => {
  io.on("connection", (socket) => {
    socket.on("joinRoom", ({ username, room }) => {
      socket.join(room);
      io.to(room).emit("userOnline", username);
    });

    socket.on("sendMessage", async ({ room, sender, text }) => {
      const msg = await Message.create({ room, sender, text });
      io.to(room).emit("receiveMessage", msg);
    });
  });
};
