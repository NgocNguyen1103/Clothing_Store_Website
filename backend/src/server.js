const port = 4001; //port fomr express server

const express = require("express");

const app = express();

const mongoose = require("mongoose")

const jwt = require("jsonwebtoken")

const multer = require("multer")

const path = require("path");// access to backend dir in express app

const cors = require("cors")

const fs = require("fs");
const { error } = require("console");
const bcrypt = require("bcryptjs");


app.use(express.json())
app.use(cors());

mongoose.connect("mongodb+srv://quangquangngoc:quangn90c2503@cluster0.2gmvb.mongodb.net/e-commerce")

const uploadDir = path.join(__dirname, ".", "upload", "images");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
//API

app.get('/', (req, res) => {
    res.send('hello')
})

const storage = multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({ storage: storage })

//upload enpoint for images
app.use('/images', express.static(uploadDir))
app.post("/upload", upload.single('product'), (req, res) => {
    res.json({
        success: 1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    })
})



// Table for creating product

const Product = mongoose.model('Product', {
    id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    new_price: {
        type: Number,
        required: true
    },
    old_price: {
        type: Number,
        require: true
    },
    date: {
        type: Date,
        default: Date.now,
    },
    available: {
        type: Boolean,
        default: true
    }
})

const Users = mongoose.model('Users', {
    id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    cartData: {
        type: Object,
    },

    date: {
        type: Date,
        default: Date.now,
    },

})

app.get('/get_all_product', async (req, res) => {
    //let products = await Product.find({})
    res.send(await Product.find({}))
})

app.post('/add_product', async (req, res) => {
    let products = await Product.find({})
    console.log(products.slice(-1));

    let new_id;
    if (products.length > 0) {
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        new_id = last_product.id + 1
    }
    else {
        new_id = 1
    }
    const product = new Product({
        id: new_id,
        name: req.body.name,
        image: req.body.image,
        category: req.body.category,
        new_price: req.body.new_price,
        old_price: req.body.old_price
    })
    console.log(product);
    await product.save();
    //console.log("saved");
    res.json({
        success: true,
        name: req.body.name
    })
})

app.post('/delete_product', async (req, res) => {
    let delete_id = req.body.id;
    await Product.findOneAndDelete({ id: delete_id })
    console.log('deleted');
    res.json(({
        success: true,

    }))

})


app.post('/signup', async (req, res) => {
    try {
        let users = await Users.find({})
        let new_id;
        if (users.length > 0) {
            let last_user_array = users.slice(-1);
            let last_user = last_user_array[0];
            new_id = last_user.id + 1
        }
        else {
            new_id = 1
        }
        let account_existed = await Users.findOne({ email: req.body.email })
        if (account_existed) {
            return res.status(400).json({
                success: false,
                error: "Email name existed"
            })
        }
        //create empty cart
        let cart = {}
        for (let i = 0; i < 300; i++) {
            cart[i] = 0;
        }

        const encrypted_password = await bcrypt.hash(req.body.password, 10)
        const user = new Users({
            id: new_id,
            name: req.body.name,
            email: req.body.email,
            password: encrypted_password,
            cartData: cart,

        })
        console.log(user);
        await user.save();
        res.json({ message: 'User registered successfully!' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: error.message });
    }

})

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body //protential error: the name of { email, password } should be equivalent to the request json to get the data

        const user = await Users.findOne({ email: email })
        if (!user) {
            return res.status(400).json({ success: false, error: "Invalid email or password" });
        }
        const valid_password = await bcrypt.compare(password, user.password)
        if (!valid_password) {
            return res.status(400).json({ success: false, error: "Invalid password" });
        }

        const token = jwt.sign({ id: user.id, email: user.email }, "hihihaha", { expiresIn: "5m" });
        res.status(200).json({ success: true, token, user_name: user.name })
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})


app.listen(port, (error) => {
    if (!error) {
        console.log(`Server running on: http://localhost:${port}`)
    }
    else {
        console.log(error);

    }
})

