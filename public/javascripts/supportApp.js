const socket = io('http://localhost:8081'); //Strat subscribing to server

// publishing message to server

var sendMsg = () => {
    var msg = $('#chatInputBox').val();
    addMsgToChatWindow(msg, 'send');   
    socket.emit("userSendMsg", msg); // publishing message to server
    // {msg: 'hello', name: 'user1'}
    $('#chatInputBox').val('');
}

socket.on("receiveUsermsg", (data) => { // subscribing to event from server
    console.log("message received at client side " + data);
    addMsgToChatWindow(data, 'receive');
});

var addMsgToChatWindow = (msg, type) => {
    if (type === 'send') {
        $('.msgContainer').append('<div class="send_msg">'+msg+'</div>');
    } else {
         $('.msgContainer').append('<div class="receive_msg">'+msg+'</div>');
    }
}   