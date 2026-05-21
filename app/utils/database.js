import mongoose  from "mongoose";
const connectDB = async () => {
    try{
        await mongoose.connect("mongodb+srv://251013_db_user:Pas12345@cluster0.qh1xgkt.mongodb.net/nextAppDataBase?appName=Cluster0")
        console.log("Success: Connected to MongoDB");
        // await mongoose.connect("mongodb://127.0.0.1:27017/nextAppDataBase",{
        // })
        console.log("Success: Connected to Local MongoDB");
    } catch (err) {
        console.log("Failure: Unconnected to MongDB");
        throw new Error()
    }
}
export default connectDB //mongodb+srv //251013_db_user:ZrEt4epdAUcHx@cluster0.qh1xgkt.mongod?b.net/NextappDatabase?appName=Cluster0


