import express from 'express';
import { router } from './router.js';

const main = async () => {
    const app = express();
    app.use(express.json());
    app.use(router);
    const PORT = 3000;

    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
};

try {
    await main();
} catch (error) {
    console.error(error);
    process.exit(1);
}
