import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';

interface Client {
  ws: WebSocket;
  assignmentId?: string;
}

const clients = new Map<string, Client>();

export const initWebSocket = (server: Server): void => {
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws: WebSocket, req) => {
    const clientId = Math.random().toString(36).substring(2);
    clients.set(clientId, { ws });
    console.log(`🔌 WebSocket client connected: ${clientId}`);

    ws.on('message', (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());
        if (message.type === 'subscribe' && message.assignmentId) {
          const client = clients.get(clientId);
          if (client) {
            client.assignmentId = message.assignmentId;
            clients.set(clientId, client);
          }
          ws.send(JSON.stringify({ type: 'subscribed', assignmentId: message.assignmentId }));
        }
      } catch (e) {
        console.error('WebSocket message parse error:', e);
      }
    });

    ws.on('close', () => {
      clients.delete(clientId);
      console.log(`🔌 WebSocket client disconnected: ${clientId}`);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
      clients.delete(clientId);
    });

    ws.send(JSON.stringify({ type: 'connected', clientId }));
  });

  console.log('🔌 WebSocket server initialized');
};

export const notifyAssignmentUpdate = (
  assignmentId: string,
  payload: {
    status: string;
    progress?: number;
    message?: string;
    result?: unknown;
  }
): void => {
  clients.forEach((client) => {
    if (
      client.ws.readyState === WebSocket.OPEN &&
      client.assignmentId === assignmentId
    ) {
      client.ws.send(
        JSON.stringify({
          type: 'assignment_update',
          assignmentId,
          ...payload,
          timestamp: new Date().toISOString(),
        })
      );
    }
  });
};

export const broadcastToAll = (payload: unknown): void => {
  clients.forEach((client) => {
    if (client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify(payload));
    }
  });
};
