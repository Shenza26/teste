const express =require('express');
require('dotenv').config();
const cors = require('cors');
const moviesRouter = require('./routes/movies');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());
app.use('/movies', moviesRouter);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}
);



