module.exports = (io) => {
  io.on('connection', (socket) => {
    socket.on('join', (wa_id) => {
      socket.join(wa_id);
    });
    socket.on('leave', (wa_id) => {
      socket.leave(wa_id);
    });
  });
};
