const dotenv = require("dotenv");
dotenv.config();

const app = require('./app');
const connectDB = require('./config/db');


// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});