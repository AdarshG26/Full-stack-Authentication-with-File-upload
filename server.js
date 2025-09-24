const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const path = require("path");
const Users = require("./models/User.js");

const port = 3000;

app.use(express.urlencoded({extended:true}))

mongoose
  .connect("mongodb://localhost:27017/fullStack_authentication_db")
  .then(() => console.log("MongoDB connected successfully..!"))
  .catch((err) => console.log(err));

cloudinary.config({
  cloud_name: "dpfzctdjp",
  api_key: "388772443753434",
  api_secret: "mA20M0cZ_2xVD4bgP64iAo_qcHU",
});

// rendering login file
app.get("/", (req, res) => {
  res.render("login.ejs", { img: null });
});

// rendering register file
app.get("/register", (req, res) => {
  res.render("register.ejs", { img: null });
});

const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});
const upload = multer({ storage: storage });

app.post("/register", upload.single("file"), async (req, res) => {
  try {
    const {name, email, password} = req.body
    const image = req.file.path;

    // upload to cloudinary
    const cloudinaryResponse = await cloudinary.uploader.upload(image, {
      folder: "fullStack_authentication_project",
    });

    // saving to database
    const db = await Users.create({
        name,
        email,
        password,
        file_name: image,
        public_id: cloudinaryResponse.public_id,
        img_url: cloudinaryResponse.secure_url
    })
    res.redirect('/')
  } catch (err) {
    console.log(err);
    res.json({ error: "Internal server error" });
  }
});

app.post('/login', async(req, res)=>{
    try {
        const {email, password} = req.body

        let user = await Users.findOne({email})
        if(!user){
            res.render('login.ejs')
        } 
        else if(user.password != password){
            res.render('login.ejs')
        } 
        else{
            res.render('profile.ejs', {user})
        }
    } catch (err) {
        console.log(err);
        res.json({ error: "Internal server error" });
    }
})


app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
