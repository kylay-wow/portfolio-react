
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';

const PORT = process.env.PORT || 3000;
const filePath = new URL('./messages.json', import.meta.url);

const allowedOrigins = [
    'http://localhost:5173',
    'https://kylay-wow.github.io'
].filter(Boolean);

const server = createServer((req, res) => {

    // CORS
    const origin = req.headers.origin;

    if (allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
    }

    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle browser preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.method === 'POST' && req.url === '/api/contact') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;

            if (body.length > 100000) {
                res.writeHead(413, {
                    'Content-Type': 'application/json'
                });
                res.end(JSON.stringify({
                    message: 'Request too large.'
                }));
                req.destroy();
            }
        });

        req.on('end', async () => {
            if (res.writableEnded) return;

            try {
                const contact = JSON.parse(body);

                // Check that the request contains an object
                if (
                    !contact ||
                    typeof contact !== 'object' ||
                    Array.isArray(contact)
                ) {
                    res.writeHead(400, {
                        'Content-Type': 'application/json'
                    });
                    res.end(JSON.stringify({
                        message: 'Invalid contact data.'
                    }));
                    return;
                }

                // Validate field types and empty values
                if (
                    typeof contact.name !== 'string' ||
                    typeof contact.email !== 'string' ||
                    typeof contact.message !== 'string' ||
                    !contact.name.trim() ||
                    !contact.email.trim() ||
                    !contact.message.trim()
                ) {
                    res.writeHead(400, {
                        'Content-Type': 'application/json'
                    });
                    res.end(JSON.stringify({
                        message: 'All fields are required.'
                    }));
                    return;
                }

                const name = contact.name.trim();
                const email = contact.email.trim();
                const message = contact.message.trim();

                // Validate email format
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(email)) {
                    res.writeHead(400, {
                        'Content-Type': 'application/json'
                    });
                    res.end(JSON.stringify({
                        message: 'Invalid email format.'
                    }));
                    return;
                }

                // Read existing messages
                const data = await readFile(filePath, 'utf-8');
                const messages = JSON.parse(data);

                // Save new message
                messages.push({
                    name,
                    email,
                    message,
                    createdAt: new Date().toISOString()
                });

                await writeFile(
                    filePath,
                    JSON.stringify(messages, null, 2)
                );

                console.log('Message saved:', name);

                res.writeHead(200, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Contact form received!'
                }));

            } catch (error) {
                console.error('Contact submission error:', error);

                const isJsonError = error instanceof SyntaxError;

                res.writeHead(isJsonError ? 400 : 500, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: isJsonError
                        ? 'Invalid JSON data.'
                        : 'Unable to save your message.'
                }));
            }
        });

    } else {
        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });
        res.end('Route not found');
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
