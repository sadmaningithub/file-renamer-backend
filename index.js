const express = require('express')
const multer = require('multer')
const cors = require('cors')
const fs = require('fs');
const app = express()
const path = require('path');
const archiver = require('archiver');
const port = 5000

app.use(cors());
app.use(express.json());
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

app.get('/download', (req, res) => {
    const archive = archiver("zip");
    res.attachment("renamed.zip");
    archive.pipe(res);

    const uploadPath = path.join(__dirname, "uploads");

    fs.readdirSync(uploadPath).forEach(file => {
        const filePath = path.join(uploadPath, file);
        archive.file(filePath, { name: file });
    });
    archive.finalize();
    // res.send(archive)
})

app.post('/upload', upload.array('images'), (req, res) => {
    console.log(req.files);

    const files = req.files.map(file => {
        return {
            name: file.filename,
            url: `http://localhost:5000/uploads/${file.filename}`
        }
    })
    res.json({
        message: "File received in the backend",
        files
    })
})

app.delete('/remove', (req, res) => {
    // console.log('this is delete route');
    // res.json({ message: "this is delete route" });
    // fs.stat("uploads/img-1.png", (err, stats)=>{
    //     if(err){
    //         console.log(err);
    //         return
    //     }
    //     console.log(stats.isFile());
    // })
    const filesPath = path.join(__dirname, "uploads")
    console.log(filesPath);
    const files = fs.readdirSync(filesPath)
    console.log(files);
    files.forEach((file)=> {
        const filePath = path.join(filesPath, file)
        console.log(filePath);
        fs.unlink(filePath, (err)=>{
            if(err){
                res.json("Failed to delete the files.")
                return
            }
            res.json("Files deleted successfully.")
        })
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
