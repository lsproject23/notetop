const build = require('../src/server');
const db = require('../src/db');
const request = require('supertest');

let app;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  app = build;
  await db.migrate.latest();
});

afterAll(async () => {
  await db.destroy();
});

describe('Notes API', () => {
  test('POST /v1/notes creates a note', async () => {
    const res = await request(app.server).post('/v1/notes').send({ title: 'Test', content: 'abc' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Test');
  });

  test('GET /v1/notes returns list', async () => {
    const res = await request(app.server).get('/v1/notes');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /v1/notes/:id returns 404 for missing', async () => {
    const res = await request(app.server).get('/v1/notes/9999');
    expect(res.statusCode).toBe(404);
  });

  test('PUT /v1/notes/:id updates note', async () => {
    const create = await request(app.server).post('/v1/notes').send({ title: 'ToUpdate' });
    const id = create.body.id;
    const upd = await request(app.server).put(`/v1/notes/${id}`).send({ title: 'Updated' });
    expect(upd.statusCode).toBe(200);
    expect(upd.body.title).toBe('Updated');
  });

  test('DELETE /v1/notes/:id deletes note', async () => {
    const create = await request(app.server).post('/v1/notes').send({ title: 'ToDelete' });
    const id = create.body.id;
    const del = await request(app.server).delete(`/v1/notes/${id}`);
    expect(del.statusCode).toBe(204);
  });
});