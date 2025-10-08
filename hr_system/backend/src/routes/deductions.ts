import { Router } from 'express';
const router = Router();

let D = [] as any[];

router.post('/', (req, res) => {
  const { employeeId, amount, reason, appliedBy } = req.body;
  const item = { id: Date.now(), employeeId, amount, reason, appliedBy, appliedAt: new Date(), status: 'active' };
  D.push(item);
  res.json(item);
});

router.get('/', (req, res) => res.json(D));

router.post('/:id/appeal', (req, res) => {
  const id = Number(req.params.id);
  const { employeeId, comment } = req.body;
  const d = D.find(x => x.id === id);
  if (!d) return res.status(404).json({ error: 'Not found' });
  d.appeal = { employeeId, comment, createdAt: new Date(), status: 'pending' };
  res.json(d);
});

export default router;
