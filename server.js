require('dotenv').config()
const app=require('./src/app')
const http=require('http')
const { intiSocketServer } = require('./src/sockets/socket.server')

const httpServer=http.createServer(app)

intiSocketServer(httpServer)

httpServer.listen(3005,()=>{
    console.log("ai buddy service is started on port 3005");
    
})