const db = require('../db');

const table = 'notes';

async function createNote({ title, content, user_id = 1 }) {
  const [id] = await db(table).insert({ title, content, user_id }).returning('id');
  return findById(id);
}

function findById(id) {
  return db(table).where({ id }).first();
}

function listAll() {
  return db(table).select('*').orderBy('created_at', 'desc');
}

function updateNote(id, data) {
  return db(table).where({ id }).update(data).then(() => findById(id));
}

function deleteNote(id) {
  return db(table).where({ id }).del();
}

module.exports = { createNote, findById, listAll, updateNote, deleteNote };