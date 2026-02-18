const express = require('express')
const multer = require('multer')
const cors = require('cors')
const fs = require('fs');
const app = express()
const path = require('path');
const port = 5000

app.use(cors());
app.use("/uploads", express.static("uploads"));
// app.use(express.json())
// app.use(express.urlencoded({ extended: false}))

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        // console.log(file.originalname);
        const givenName = 'img'
        const ext = path.extname(file.originalname)
        // console.log(ext);
        const storedFiles = fs.readdirSync('uploads/')
        // console.log(storedFiles);
        const srNo = storedFiles.length + 1
        cb(null, givenName + "-" + srNo + ext);
    }
})

const upload = multer({ storage: storage })

app.post('/upload', upload.array('images'), (req, res) => {
    console.log(req.files);
    res.json({
        message: "File received in the backend",
        file: req.file
    })
})

app.get('/', (req, res) => {
    res.send('File re-namer app')
})

// app.post('/uploads', upload.single("document"), (req, res) => {
//     console.log(req.body);
//     console.log(req.file);
// })

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
