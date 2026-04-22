import express from 'express';
import { verifyToken } from '../middleware/auth.middleware.js';
import { getCompanies, getCompanyById, createCompany } from '../controllers/company.controller.js';

const router = express.Router();

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/', verifyToken, createCompany);

export default router;
