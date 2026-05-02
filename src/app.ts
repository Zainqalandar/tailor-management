import { Request, Response } from 'express';
const express = require('express');

const app = express();
const cors = require('cors');

const authRoutes = require('./routers/auth.routes');
const noteRoutes = require('./routers/note.routes');

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/v1/notes', noteRoutes);

module.exports = app;
