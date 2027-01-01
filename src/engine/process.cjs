'use strict';
// A separate process, so the window stays smooth and a model crash cannot close the app.
const { Engine } = require('./engine.cjs');
const { Models } = require('./models.cjs');

const models = new Models(process.argv[2]);
let engine;

const jobs = {
  async start() { engine ??= await (async () => { const e = new Engine(models); await e.start(); return e; })(); },
  async hear({ samples, options }) { await jobs.start(); return engine.hear(samples, options); },
};

process.parentPort.on('message', async ({ data: { id, job, input } }) => {
  try {
    process.parentPort.postMessage({ id, result: await jobs[job](input) });
  } catch (error) {
    process.parentPort.postMessage({ id, error: error.message });
  }
});
