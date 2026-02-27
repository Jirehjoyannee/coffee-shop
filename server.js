const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const coffeeData = {
    cappuccino: {
        ingredients: [
            "1 shot espresso",
            "Steamed milk",
            "Milk foam",
            "Sugar (optional)"
        ]
    },
    latte: {
        ingredients: [
            "1 shot espresso",
            "Steamed milk",
            "Light foam"
        ]
    },
    espresso: {
        ingredients: [
            "Finely ground coffee beans",
            "Hot water"
        ]
    },
    americano: {
        ingredients: [
            "1 shot espresso",
            "Hot water"
        ]
    }
};

app.get("/search", (req, res) => {
    const query = req.query.name.toLowerCase();

    if (coffeeData[query]) {
        res.json(coffeeData[query]);
    } else {
        res.json({ ingredients: [] });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});