require('dotenv').config();
const app = require('./src/app'); // No curly braces here
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  // app should now be the express function
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
    console.error("Failed to start server:", err);
});