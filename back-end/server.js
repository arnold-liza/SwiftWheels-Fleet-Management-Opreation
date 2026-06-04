const express = require('express');
const app = express();
const port = 3000 
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2');
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'vrs'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
  } else {
    console.log('Connected to MySQL');
  }
});


// STATIC SECURITY VALUES

const JWT_SECRET = 'your_super_secret_jwt_key';

// AUTHENTICATION MIDDLEWARE
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extract token from "Bearer <token>"

    if (!token) return res.status(401).json({ error: 'Access Denied: No Token Provided' });

    jwt.verify(token, JWT_SECRET, (err, verified) => {
        if (err) return res.status(403).json({ error: 'Invalid Token' });
        req.user = verified;
        next();
    });
};

// AUTHENTICATION ROUTES

// Register User
app.post('/api/auth/register', async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        db.query(
            'INSERT INTO users (userName, password, Role) VALUES (?, ?, ?)',
            [username, hashedPassword, role],
            (err, result) => {
                if (err) return res.status(500).json({ error: err.message });
                res.status(201).json({ message: 'User registered successfully!' });
            }
        );
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login User
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users WHERE userName = ?', [username], async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(400).json({ error: 'User not found' });

        const user = results[0];
        const validPass = await bcrypt.compare(password, user.password);
        if (!validPass) return res.status(400).json({ error: 'Invalid password' });

        const token = jwt.sign({ id: user.id, role: user.Role }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, message: 'Logged in successfully' });
    });
});

// CRUD OPERATIONS (PROTECTED)

// --- CUSTOMERS ---
app.post('/api/customers', verifyToken, (req, res) => {
    const { national_id, full_name, phone, email, address } = req.body;
    db.query(
        'INSERT INTO customer (national_id, full_name, phone, email, address) VALUES (?, ?, ?, ?, ?)',
        [national_id, full_name, phone, email, address],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: result.insertId, message: 'Customer created' });
        }
    );
});

app.get('/api/customers', verifyToken, (req, res) => {
    db.query('SELECT * FROM customer', (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/customers/:id', verifyToken, (req, res) => {
    const { national_id, full_name, phone, email, address } = req.body;
    db.query(
        'UPDATE customer SET national_id=?, full_name=?, phone=?, email=?, address=? WHERE id=?',
        [national_id, full_name, phone, email, address, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Customer updated' });
        }
    );
});

app.delete('/api/customers/:id', verifyToken, (req, res) => {
    db.query('DELETE FROM customer WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Customer deleted' });
    });
});

// --- VEHICLES ---
app.post('/api/vehicles', verifyToken, (req, res) => {
    const { plate_number, brand, model, year, vehicle_type, purchase_price, status } = req.body;
    db.query(
        'INSERT INTO vehicle (plate_number, brand, model, YEar, Vehicle_Type, Purchase_price, Status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [plate_number, brand, model, year, vehicle_type, purchase_price, status],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: result.insertId, message: 'Vehicle created' });
        }
    );
});

app.get('/api/vehicles', verifyToken, (req, res) => {
    db.query('SELECT * FROM vehicle', (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/vehicles/:id', verifyToken, (req, res) => {
    const { plate_number, brand, model, year, vehicle_type, purchase_price, status } = req.body;
    db.query(
        'UPDATE vehicle SET plate_number=?, brand=?, model=?, YEar=?, Vehicle_Type=?, Purchase_price=?, Status=? WHERE id=?',
        [plate_number, brand, model, year, vehicle_type, purchase_price, status, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Vehicle updated' });
        }
    );
});

app.delete('/api/vehicles/:id', verifyToken, (req, res) => {
    db.query('DELETE FROM vehicle WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Vehicle deleted' });
    });
});

// --- RESERVATIONS / RENTALS ---
app.post('/api/reservations', verifyToken, (req, res) => {
    const { customer_id, vehicle_id, reservation_date, start_date, end_date, reservation_status, return_date, rental_fee, rental_status } = req.body;
    db.query(
        'INSERT INTO reservation_rental (customer_id, vehicle_id, REservation_Date, start_Date, end_date, REservation_Status, Return_date, Rental_Fee, Rental_Status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [customer_id, vehicle_id, reservation_date, start_date, end_date, reservation_status, return_date, rental_fee, rental_status],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: result.insertId, message: 'Reservation created' });
        }
    );
});

app.get('/api/reservations', verifyToken, (req, res) => {
    db.query('SELECT * FROM reservation_rental', (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.put('/api/reservations/:id', verifyToken, (req, res) => {
    const { customer_id, vehicle_id, reservation_date, start_date, end_date, reservation_status, return_date, rental_fee, rental_status } = req.body;
    db.query(
        'UPDATE reservation_rental SET customer_id=?, vehicle_id=?, REservation_Date=?, start_Date=?, end_date=?, REservation_Status=?, Return_date=?, Rental_Fee=?, Rental_Status=? WHERE id=?',
        [customer_id, vehicle_id, reservation_date, start_date, end_date, reservation_status, return_date, rental_fee, rental_status, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Reservation updated' });
        }
    );
});

app.delete('/api/reservations/:id', verifyToken, (req, res) => {
    db.query('DELETE FROM reservation_rental WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Reservation deleted' });
    });
});

// CUSTOM REPORT GENERATION ENDPOINT
app.get('/api/reports/rental-summary', verifyToken, (req, res) => {
    const queryStr = `
        SELECT 
            c.full_name AS customer_fullname,
            c.national_id AS customer_national_id,
            c.phone AS customer_phonenumber,
            v.plate_number AS vehicle_plate_number,
            v.brand AS vehicle_brand,
            v.model AS vehicle_model,
            v.YEar AS vehicle_year,
            v.Vehicle_Type AS vehicle_type,
            rr.REservation_Date AS reservation_date,
            rr.start_Date AS rental_start_date,
            rr.end_date AS rental_end_date,
            rr.REservation_Status AS reservation_status,
            rr.Return_date AS return_date,
            rr.Rental_Fee AS rental_fee,
            rr.Rental_Status AS rental_status
        FROM reservation_rental rr
        INNER JOIN customer c ON rr.customer_id = c.id
        INNER JOIN vehicle v ON rr.vehicle_id = v.id
    `;
    
    db.query(queryStr, (err, reportData) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({
            generated_at: new Date(),
            total_records: reportData.length,
            data: reportData
        });
    });
});

app.listen(port, () => {
  console.log(`Server is running on port:http://localhost:${port}`);
});
