const natural = require("natural");
const fs = require("fs");
const csv = require("csv-parser");

const classifier = new natural.BayesClassifier();

fs.createReadStream("dataset.csv")
.pipe(csv())
.on("data", (row) => {

    const combined =
        row.description + " " +
        row.parameters + " " +
        row.return_type + " " +
        row.library + " " +
        row.keywords;

    classifier.addDocument(combined, row.function_name);

})
.on("end", () => {

    classifier.train();

    classifier.save("model.json", () => {
        console.log("Model trained and saved!");
    });

});
