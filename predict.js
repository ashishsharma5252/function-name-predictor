
const natural = require("natural");

natural.BayesClassifier.load("model.json", null, function(err, classifier) {

    const inputMetadata =
        "Adds two integers int a int b return int keywords add sum";

    const prediction = classifier.classify(inputMetadata);

    console.log("Predicted Function Name:", prediction);

});
