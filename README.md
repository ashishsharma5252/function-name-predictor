
Lightweight Function Name Prediction from Metadata (Node.js)

Steps to Run:

1. Install dependencies
npm install

2. Train the model
npm run train

3. Test prediction
npm run predict

4. Run API server
npm start

API Request Example:

POST http://localhost:3000/predict

Body:
{
 "metadata": "Adds two integers int a int b return int keywords add sum"
}
