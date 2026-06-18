import { IncomingMessage } from "http";
import WebSocket, { WebSocketServer } from "ws";

// Store channels and active subscriptions
const channels = new Map<string, Set<WebSocket>>();

// Track total clients mapped by connection ID
let totalActiveConnections = 0;

export interface PubSubMessage {
  channel: string;
  action: "publish" | "subscribe" | "unsubscribe" | "presence";
  data?: any;
}

export function initWebSocketServer(server: any) {
  const wss = new WebSocketServer({ noServer: true });

  // Ensure errors on the WebSocketServer itself are handled
  wss.on("error", (err) => {
    console.error("[WSS GLOBAL ERROR] WebSocket Server error:", err);
  });

  // Integrate WebSocket upgrade mechanism alongside standard HTTP server on same port
  server.on("upgrade", (request: IncomingMessage, socket: any, head: any) => {
    // Prevent unhandled errors on the upgrade socket
    socket.on("error", (err: any) => {
      console.error("[WS UPGRADE SOCKET ERROR] Error during upgrading sequence:", err);
    });

    try {
      const parsedUrl = new URL(request.url || "", "http://localhost");
      if (parsedUrl.pathname === "/ws/pubsub") {
        wss.handleUpgrade(request, socket, head, (ws) => {
          wss.emit("connection", ws, request);
        });
      }
    } catch (urlErr) {
      console.error("[WS UPGRADE URL PARSE ERROR] Error parsing request URL:", urlErr);
    }
  });

  wss.on("connection", (ws: WebSocket, req: IncomingMessage) => {
    ws.on("error", (err) => {
      console.error("[WS SOCKET CLIENT ERROR] Active connection socket error:", err);
    });

    totalActiveConnections++;
    const ip = req.socket.remoteAddress;
    console.log(`[WS CONNECTED] Active concurrent connection opened from IP: ${ip}. Total connections: ${totalActiveConnections}`);

    // Broadcast updated presence to presence channel
    broadcastPresence();

    // Default subscribe to general status and presence channel
    subscribeClient("presence_stream", ws);

    ws.on("message", (rawMessage: string) => {
      try {
        const parsed: PubSubMessage = JSON.parse(rawMessage);
        
        switch (parsed.action) {
          case "subscribe":
            if (parsed.channel) {
              subscribeClient(parsed.channel, ws);
              // Send instant confirmation
              ws.send(JSON.stringify({
                channel: parsed.channel,
                action: "subscribe_ack",
                data: { success: true, timestamp: new Date().toISOString() }
              }));
            }
            break;

          case "unsubscribe":
            if (parsed.channel) {
              unsubscribeClient(parsed.channel, ws);
              ws.send(JSON.stringify({
                channel: parsed.channel,
                action: "unsubscribe_ack",
                data: { success: true }
              }));
            }
            break;

          case "publish": // Client-side publish fallback or heartbeat support
            if (parsed.channel && parsed.data) {
              publishToChannel(parsed.channel, parsed.data);
            }
            break;

          default:
            ws.send(JSON.stringify({ error: "Invalid action type specified" }));
        }
      } catch (err) {
        ws.send(JSON.stringify({ error: "Malformatted message format. Use strict json." }));
      }
    });

    ws.on("close", () => {
      totalActiveConnections = Math.max(0, totalActiveConnections - 1);
      console.log(`[WS DISCONNECTED] Active client closed connection. Total concurrent: ${totalActiveConnections}`);
      
      // Clean up client from all channels
      channels.forEach((clients, channelName) => {
        if (clients.has(ws)) {
          clients.delete(ws);
        }
      });

      broadcastPresence();
    });
  });

  return wss;
}

function subscribeClient(channel: string, ws: WebSocket) {
  if (!channels.has(channel)) {
    channels.set(channel, new Set<WebSocket>());
  }
  channels.get(channel)!.add(ws);
  console.log(`[WS SUBSCRIBE] Client subscribed to room: [${channel}]`);
}

function unsubscribeClient(channel: string, ws: WebSocket) {
  const clients = channels.get(channel);
  if (clients) {
    clients.delete(ws);
    console.log(`[WS UNSUBSCRIBE] Client unsubscribed from room: [${channel}]`);
    if (clients.size === 0) {
      channels.delete(channel);
    }
  }
}

export function publishToChannel(channel: string, data: any) {
  const clients = channels.get(channel);
  if (!clients || clients.size === 0) return;

  const payload = JSON.stringify({
    channel,
    action: "publish",
    data,
    timestamp: new Date().toISOString()
  });

  let broadcastCount = 0;
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(payload);
      broadcastCount++;
    }
  });

  console.log(`[WS PUBLISH] Published update to [${channel}] targeting ${broadcastCount} active subscriber(s).`);
}

function broadcastPresence() {
  publishToChannel("presence_stream", {
    concurrentConnections: totalActiveConnections,
    activeSubscribedChannelsCount: channels.size
  });
}

export function getActiveConnectionsCount() {
  return totalActiveConnections;
}
