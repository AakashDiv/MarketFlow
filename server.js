
const app = require("./app");
const {connectDB, disconnectDB} = require("./config/db/connection")

const PORT= process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI


const server = async(URI)=>{
   
       try {
              if(!URI){
                  throw new Error("MongoDB URI is Blank")
              }

              
              await connectDB(URI);
              

               const serverInstance = app.listen(PORT, ()=>{
                   console.log(`server running on port http://localhost:${PORT}`)
               })

               const shutdown = async()=>{
                      console.log("server shutdown successfuly...")
                      serverInstance.close(async()=>{
                        await disconnectDB(URI)
                             process.exit(0)
                      })
               }

               process.on('SIGTERM', shutdown)
               process.on('SIGINT', shutdown)

       } catch (error) {
         console.log("failed to start server", error);
         process.exit(1)
       }
}

server(MONGO_URI)
