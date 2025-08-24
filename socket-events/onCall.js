import { io } from "../server.js"

const onCall = async (participants) => {
    if(participants.receiever.socketId){
        io.to(participants.receiever.socketId).emit('incomingCall' , participants);
    }
};

export default onCall;
