import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: Number(process.env.PORT) || 8080 });

interface User {
    socket: WebSocket,
    room: string
}

const allSockets: User[] = []

wss.on("connection", (socket) => {
    socket.on("message", (message) => {
        const parsedMessage = JSON.parse(message as unknown as string)

        if (parsedMessage.type == "join") {
            allSockets.push({
                socket,
                room: parsedMessage.payload.room
            })
        }

        let currentRoom = null
        if (parsedMessage.type == "chat") {

            for (let i = 0; i < allSockets.length; i++) {
                if (allSockets[i]?.socket == socket) {
                    currentRoom = allSockets[i]!.room
                }
            }
        }

        for (let i = 0; i < allSockets.length; i++) {
            if (allSockets[i]?.room == currentRoom) {
                allSockets[i]?.socket.send(parsedMessage.payload.message)
            }
        }

    })
})