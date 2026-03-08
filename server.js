
const express = require("express");
const natural = require("natural");

const app = express();
app.use(express.json());

natural.BayesClassifier.load("model.json", null, function(err, classifier) {

    app.post("/predict", (req, res) => {

        const metadata = req.body.metadata;

        const prediction = classifier.classify(metadata);

        res.json({ function_name: prediction });

    });

    app.listen(6000, () => {
        console.log("Server running on port 6000");
    });

});
