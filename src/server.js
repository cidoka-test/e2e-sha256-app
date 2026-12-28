import { createServer } from 'node:http';
import { priceOf } from './pricing.js';

const port = Number(process.env.PORT ?? 3000);

createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/health') {
        res.writeHead(200).end('ok');
        return;
    }
    if (url.pathname === '/price') {
        const quantity = Number(url.searchParams.get('quantity') ?? 1);
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ total: priceOf(quantity) }));
        return;
    }
    res.writeHead(404).end();
}).listen(port);
