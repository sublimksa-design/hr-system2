import { Router } from 'express';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' });
const router = Router();

// تسجيل حضور بصورة (يحفظ الصورة ويخزن سجل اختبارياً)
router.post('/clock', upload.single('photo'), async (req, res) => {
  const { employeeId, siteId, method } = req.body;
  const file = req.file;
  const record = {
    id: Date.now(),
    employeeId,
    siteId,
    method,
    photo: file ? file.path : null,
    time: new Date()
  };
  return res.json({ ok: true, record });
});

export default router;
