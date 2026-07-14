

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())



mongoose.connect("mongodb+srv://shaun:ares2008@cluster0.dsyjzb7.mongodb.net/pets-db?appName=Cluster0").then(

    () => {
        console.log("mongodb connected")
    }

).catch((error) => {
    console.log(error)
})

const Pet = mongoose.model("pets", new mongoose.Schema(
    {
        bookingId: String,
        petName: String,
        petType: String,
        breed: String,
        age: Number,
        weightKg: Number,
        vaccinationStatus: String,
        ownerName: String,
        ownerPhone: String,
        ownerEmail: String,
        checkInDate: Date,
        checkOutDate: Date,
        kennelNumber: String
    }
))

app.get("/test", (req, res) => {

    res.send("hello world")
})

app.post("/add-pet", async (req, res) => {

    await Pet.create(req.body)
    res.json({ "status": "success" })
})

app.post("/view-pets", async (req, res) => {

    const pets = await Pet.find()
    res.json(pets)
})

app.listen(3000, () => {

    console.log("server started")
})
