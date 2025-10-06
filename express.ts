import express from "express";

const app = express();

app.get('/', (req, res) => {
    const name = req.query.name || 'there';
    res.send(`Hello ${name}!`);
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
})
