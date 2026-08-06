const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

/**
 * Socket.io setup for real-time features:
 * - Live tracking (ambulance, doctor home visit)
 * - Video consultation signaling
 * - Notifications
 * - Emergency alerts
 */

let io;

const setupSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  // Authentication middleware
  io.use((socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.query.token;

    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      socket.userRole = decoded.role;
      next();
    } catch (error) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`🔌 User connected: ${socket.userId} (${socket.userRole})`);

    // Join personal room
    socket.join(`user:${socket.userId}`);

    // Join role-based room
    socket.join(`role:${socket.userRole}`);

    /**
     * LOCATION TRACKING
     */
    socket.on('track:start', (data) => {
      const { bookingId, type } = data; // type: 'ambulance' | 'doctor'
      socket.join(`tracking:${bookingId}`);
      console.log(`📍 Tracking started for booking ${bookingId}`);
    });

    socket.on('track:location', (data) => {
      const { bookingId, latitude, longitude, timestamp } = data;

      // Broadcast location to all clients tracking this booking
      socket.to(`tracking:${bookingId}`).emit('track:update', {
        bookingId,
        latitude,
        longitude,
        timestamp: timestamp || new Date().toISOString(),
        userId: socket.userId,
      });
    });

    socket.on('track:stop', (data) => {
      const { bookingId } = data;
      socket.leave(`tracking:${bookingId}`);
    });

    /**
     * VIDEO CONSULTATION (WebRTC Signaling)
     */
    socket.on('video:join', (data) => {
      const { appointmentId } = data;
      socket.join(`video:${appointmentId}`);
      socket.to(`video:${appointmentId}`).emit('video:user-joined', {
        userId: socket.userId,
        role: socket.userRole,
      });
    });

    socket.on('video:offer', (data) => {
      const { appointmentId, offer } = data;
      socket.to(`video:${appointmentId}`).emit('video:offer', {
        userId: socket.userId,
        offer,
      });
    });

    socket.on('video:answer', (data) => {
      const { appointmentId, answer } = data;
      socket.to(`video:${appointmentId}`).emit('video:answer', {
        userId: socket.userId,
        answer,
      });
    });

    socket.on('video:ice-candidate', (data) => {
      const { appointmentId, candidate } = data;
      socket.to(`video:${appointmentId}`).emit('video:ice-candidate', {
        userId: socket.userId,
        candidate,
      });
    });

    socket.on('video:leave', (data) => {
      const { appointmentId } = data;
      socket.to(`video:${appointmentId}`).emit('video:user-left', {
        userId: socket.userId,
      });
      socket.leave(`video:${appointmentId}`);
    });

    /**
     * NOTIFICATIONS
     */
    socket.on('notification:send', (data) => {
      const { userId, notification } = data;
      io.to(`user:${userId}`).emit('notification:receive', notification);
    });

    socket.on('notification:mark-read', (data) => {
      const { notificationId } = data;
      // The actual DB update happens via REST API
      socket.emit('notification:read-confirmed', { notificationId });
    });

    /**
     * EMERGENCY
     */
    socket.on('emergency:alert', (data) => {
      const { hospitalId, ambulanceId, emergencyData } = data;

      // Alert hospital
      if (hospitalId) {
        io.to(`user:${hospitalId}`).emit('emergency:incoming', emergencyData);
      }

      // Alert ambulance driver
      if (ambulanceId) {
        io.to(`user:${ambulanceId}`).emit('emergency:dispatch', emergencyData);
      }

      // Alert nearby emergency services
      io.to('role:ambulance').emit('emergency:nearby', emergencyData);
    });

    socket.on('emergency:sos', (data) => {
      // Broadcast to all connected admins and emergency services
      io.to('role:admin').emit('emergency:sos-received', {
        ...data,
        userId: socket.userId,
        timestamp: new Date().toISOString(),
      });
    });

    /**
     * Ambulance-specific events
     */
    socket.on('ambulance:accept', (data) => {
      const { bookingId } = data;
      io.to(`tracking:${bookingId}`).emit('ambulance:accepted', {
        driverId: socket.userId,
        bookingId,
      });
    });

    socket.on('ambulance:arrived', (data) => {
      const { bookingId } = data;
      io.to(`tracking:${bookingId}`).emit('ambulance:arrived', {
        bookingId,
      });
    });

    socket.on('ambulance:complete', (data) => {
      const { bookingId } = data;
      io.to(`tracking:${bookingId}`).emit('ambulance:completed', {
        bookingId,
      });
    });

    /**
     * Doctor availability
     */
    socket.on('doctor:status', (data) => {
      const { isAvailable } = data;
      io.to('role:patient').emit('doctor:status-update', {
        userId: socket.userId,
        isAvailable,
      });
    });

    /**
     * Disconnect
     */
    socket.on('disconnect', (reason) => {
      console.log(`🔌 User disconnected: ${socket.userId} (${reason})`);
    });
  });

  return io;
};

/**
 * Get Socket.io instance
 */
const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

/**
 * Emit event to a specific user
 */
const emitToUser = (userId, event, data) => {
  if (io) {
    io.to(`user:${userId}`).emit(event, data);
  }
};

/**
 * Emit event to a role group
 */
const emitToRole = (role, event, data) => {
  if (io) {
    io.to(`role:${role}`).emit(event, data);
  }
};

/**
 * Emit event to a tracking room
 */
const emitToTracking = (bookingId, event, data) => {
  if (io) {
    io.to(`tracking:${bookingId}`).emit(event, data);
  }
};

module.exports = {
  setupSocket,
  getIO,
  emitToUser,
  emitToRole,
  emitToTracking,
};

