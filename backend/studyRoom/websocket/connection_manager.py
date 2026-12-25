from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections = {}

    async def connect(self, ws: WebSocket, room_id):
        await ws.accept()

        if room_id not in self.active_connections:
            self.active_connections[room_id] = set()
            self.active_connections[room_id].add(ws)

    def disconnect(self, ws: WebSocket, room_id):
        if room_id in self.active_connections:
            self.active_connections[room_id].discard(ws)

            if not self.active_connections[room_id]:
                del self.active_connections[room_id]

    async def broadcast(self, room_id, message):
        if room_id in self.active_connections:
            for connection in list(self.active_connections[room_id]):
                try:
                    await connection.send_json(message)
                except Exception as e:
                    print("Unable to send message", e)
                    self.disconnect(connection, room_id)