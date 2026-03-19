const Note = require('../models/noteModel');

async function list(request, reply) {
  const notes = await Note.listAll();
  reply.send(notes);
}

async function create(request, reply) {
  const { title, content } = request.body;
  if (!title) return reply.status(400).send({ error: 'title required' });
  const note = await Note.createNote({ title, content });
  reply.code(201).send(note);
}

async function getById(request, reply) {
  const note = await Note.findById(request.params.id);
  if (!note) return reply.code(404).send({ error: 'not found' });
  reply.send(note);
}

async function update(request, reply) {
  const note = await Note.updateNote(request.params.id, request.body);
  reply.send(note);
}

async function remove(request, reply) {
  await Note.deleteNote(request.params.id);
  reply.code(204).send();
}

module.exports = { list, create, getById, update, remove };