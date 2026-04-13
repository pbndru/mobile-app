const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { Low, JSONFile } = require('lowdb');
const path = require('path');

const app = express();
app.use(express.json());

const file = path.join(__dirname, 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function initDB() {
  await db.read();
  db.data ||= { profiles: [] };
  await db.write();
}

initDB();

// Get all profiles
app.get('/profiles', async (req, res) => {
  await db.read();
  res.json(db.data.profiles);
});

// Get profile by id
app.get('/profiles/:id', async (req, res) => {
  await db.read();
  const p = db.data.profiles.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'not found' });
  res.json(p);
});

// Create profile
app.post('/profiles', async (req, res) => {
  await db.read();
  const { name, role, ageRange, allowedApps } = req.body;
  const profile = { id: uuidv4(), name, role, ageRange, allowedApps: allowedApps || [] };
  db.data.profiles.push(profile);
  await db.write();
  res.status(201).json(profile);
});

// Update profile
app.put('/profiles/:id', async (req, res) => {
  await db.read();
  const idx = db.data.profiles.findIndex(x => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  const updated = { ...db.data.profiles[idx], ...req.body };
  db.data.profiles[idx] = updated;
  await db.write();
  res.json(updated);
});

// Delete profile
app.delete('/profiles/:id', async (req, res) => {
  await db.read();
  const idx = db.data.profiles.findIndex(x => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  db.data.profiles.splice(idx, 1);
  await db.write();
  res.status(204).send();
});

// Simple health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API listening on ${port}`));
