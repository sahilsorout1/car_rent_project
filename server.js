const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

const dbURI = 'mongodb+srv://sahil:Sahil%40123@cluster0.ytat5je.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(dbURI)
    .then(() => console.log('✅ Connected to Cloud MongoDB'))
    .catch(err => console.error('❌ Cloud Connection Error:', err));


// --- 2. Define Data Model ---
// This tells the database what a "Booking" looks like
const bookingSchema = new mongoose.Schema({
    customerName: String,
    email: String,
    bookingDate: String,
    carType: String,
    status: { type: String, default: 'Pending' }
});

const Booking = mongoose.model('Booking', bookingSchema);

// --- 3. Middleware ---
// This allows the server to read data from HTML forms
app.use(bodyParser.urlencoded({ extended: true }));
// This allows the server to show your HTML files in the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// --- 4. Routes ---

// This handles the "Book Now" button click
app.post('/book-now', async (req, res) => {
    try {
        // Create a new booking in the database
        const newBooking = new Booking({
            customerName: req.body.fullName, 
            email: req.body.email,
            bookingDate: req.body.date,
            carType: req.body.car
        });

        // Save it
        await newBooking.save();
        console.log("New Booking Saved:", newBooking);
        
        // Show a success message to the user
        res.send(`
            <body style="background-color: #0e0e0e; color: #fff; font-family: sans-serif; text-align: center; padding-top: 50px;">
                <h1 style="color: #0ff;">Booking Successful!</h1>
                <p>Thank you, ${req.body.fullName}. We have reserved your ${req.body.car}.</p>
                <a href="/index.html" style="color: #f0f; text-decoration: none; font-size: 1.2rem;">Return Home</a>
            </body>
        `);
    } catch (error) {
        res.status(500).send("Error processing booking.");
    }
});

// Start the Server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
