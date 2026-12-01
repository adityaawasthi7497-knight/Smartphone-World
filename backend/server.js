const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '20kb' }));

app.get('/', (_req, res) => res.json({ service: 'Smartphone World API', status: 'ok' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'Backend is running' }));

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).json({ message: 'Name, email, and message are required.' });
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email));
  if (!emailValid) return res.status(400).json({ message: 'Please provide a valid email address.' });
  // Demo backend endpoint: validates and acknowledges the submission.
  console.log('Contact submission received:', { name, email, subject: subject || 'other', messageLength: String(message).length });
  return res.status(201).json({ message: 'Contact message received successfully.' });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body || {};
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return res.status(400).json({ message: 'Please provide a valid email address.' });
  }
  // Demo backend endpoint: validates and acknowledges the subscription.
  console.log('Newsletter subscription received:', email);
  return res.status(201).json({ message: 'Newsletter subscription received.' });
});

app.use((req, res) => res.status(404).json({ message: 'API route not found.' }));
app.listen(PORT, () => console.log(`Smartphone World API listening on port ${PORT}`));
