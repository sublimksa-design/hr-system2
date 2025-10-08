import { Router } from 'express';
import { getRepository } from 'typeorm';
import { Employee } from '../models/Employee';

const router = Router();

router.get('/', async (req, res) => {
  const repo = getRepository(Employee);
  const employees = await repo.find();
  res.json(employees);
});

router.post('/', async (req, res) => {
  const repo = getRepository(Employee);
  const { firstName, lastName, empNumber, baseSalary } = req.body;
  const e = repo.create({ firstName, lastName, empNumber, baseSalary });
  await repo.save(e);
  res.json(e);
});

export default router;
