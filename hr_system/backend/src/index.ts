import 'reflect-metadata';
import { createConnection } from 'typeorm';
import app from './app';

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 4000;

createConnection()
  .then(async () => {
    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection error', err);
    process.exit(1);
  });
