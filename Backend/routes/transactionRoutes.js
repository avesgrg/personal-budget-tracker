const express = require('express');
const router = express.Router();
const { register, login, addTransaction, getTransactions, deleteTransaction } = require('../controllers/transactionController');
const protect = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/transactions', protect, addTransaction);
router.get('/transactions', protect, getTransactions);
router.delete('/transactions/:id', protect, deleteTransaction);

module.exports = router;