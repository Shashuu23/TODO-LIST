// H01nk4NP365cqW41  
//  mongodb+srv://shashikumar220101:H01nk4NP365cqW41@cluster0.kyvcgnu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

const mongoose = require ('mongoose')

function Runserver (){
    try {
        mongoose.connect('mongodb+srv://shashikumar220101:H01nk4NP365cqW41@cluster0.kyvcgnu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
        console.log('mongoDB connected')
    } catch (error) {
        console.log('not connected', error)
    }
}

module.exports = Runserver