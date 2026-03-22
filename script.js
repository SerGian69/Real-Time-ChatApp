// YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
    apiKey: "AIzaSyBejjYWa1EQK3B9hlUvz0gUC_0z9Oauo8o",
    authDomain: "gchat-926cc.firebaseapp.com",
    databaseURL: "https://gchat-926cc-default-rtdb.firebaseio.com",
    projectId: "gchat-926cc",
    storageBucket: "gchat-926cc.appspot.com",
    messagingSenderId: "924765443597",
    appId: "1:924765443597:android:d776f11d120cb628786744"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database().ref("messages");


function sendMessage() {

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    db.push({
        name: name,
        message: message
    });

    document.getElementById("message").value = "";
}


db.on("child_added", function(data) {

    let chat = document.getElementById("chat");

    chat.innerHTML +=
        "<p><b>" +
        data.val().name +
        ":</b> " +
        data.val().message +
        "</p>";

});