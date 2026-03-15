const express = require('express');
const app = express();

const products = [
    {id:1,name:"Oneplus",price:30000,image:"https://m.media-amazon.com/images/I/612ytK4luvL._SL1500_.jpg"},
    {id:2,name:"Iphone",price:60000,image:"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/c379ba4c-68af-4410-95ba-c739979192f7.jpg"},
    {id:3,name:"Vivo",price:25000,image:"https://www.frandroid.com/wp-content/uploads/2023/06/vivo-v29-lite-frandroid-2023.png"},
    {id:4,name:"Moto",price:24000,image:"https://tse1.mm.bing.net/th/id/OIP.n3LA8RZo2RENHuMd8gswxAHaHa?pid=Api&P=0&h=180"},
    {id:5,name:"Oneplus",price:20000,image:"https://m.media-amazon.com/images/I/612ytK4luvL._SL1500_.jpg"},
];


app.use(express.static('public'));
app.get('/', (req, res) => {
    res.send("hello");
});

app.get('/about/:name', (req, res) => {
    const name = req.params.name;
    const filterPrice = parseInt(req.query.q);


    let results = products.filter(p => p.name.toLowerCase() === name.toLowerCase());

    if (name.toLowerCase() === "all") {
       
        results = products;
    }
    if (!isNaN(filterPrice)) {
        results = results.filter(p => p.price === filterPrice);
    }

    if (results.length === 0) {
        return res.json([]);
    }

    res.json(results);
});

app.get('/contact', (req, res) => {
    res.send(`query:${req.query.q}`);
});


app.listen(8080, () => {
    console.log(`http://localhost:8080`);
});