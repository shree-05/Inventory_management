const mongoose = require("mongoose");
const uri = "mongodb+srv://svkunalpatil:kunal0309@cluster0.xviwj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0pp";


function main() {
    mongoose.connect(uri).then(() => {
        console.log("Succesfull")
    
    }).catch((err) => {
        console.log("Error: ", err)
    })
}

module.exports = { main };