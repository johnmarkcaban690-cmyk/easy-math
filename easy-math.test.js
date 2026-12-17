import test from 'node:test';
import assert from 'node:assert/strict';
import { Progress } from '../public/js/progress.js';
import { Settings } from '../public/js/settings.js';

const storage = new Map();
globalThis.localStorage = {
  getItem(key) { return storage.has(key) ? storage.get(key) : null; },
  setItem(key, value) { storage.set(key, String(value)); },
};

test('progress starts at zero', () => {
  storage.clear();
  const state = Progress.load();
  assert.equal(state.totalCompleted, 0);
  assert.equal(state.correct, 0);
  assert.equal(state.incorrect, 0);
  assert.equal(Progress.accuracy(state), 0);
});

test('exercise answers update totals and accuracy', () => {
  storage.clear();
  Progress.recordExercise('Addition', true);
  Progress.recordExercise('Subtraction', false);
  const state = Progress.load();
  assert.equal(state.totalCompleted, 2);
  assert.equal(state.correct, 1);
  assert.equal(state.incorrect, 1);
  assert.equal(Progress.accuracy(state), 50);
  assert.equal(state.exercises.length, 2);
});

test('quiz results persist and count answers once', () => {
  storage.clear();
  Progress.recordQuiz(8, 2, 80, 'Addition', 'easy');
  const state = Progress.load();
  assert.equal(state.totalCompleted, 10);
  assert.equal(state.correct, 8);
  assert.equal(state.incorrect, 2);
  assert.equal(state.quizResults[0].percentage, 80);
  assert.equal(state.exercises[0].result, '8/10 (80%)');
});

test('reset clears all progress', () => {
  Progress.recordExercise('Division', true);
  Progress.reset();
  assert.deepEqual(Progress.load(), Progress.defaultState());
});

test('voice language is always English', () => {
  storage.set('easyMathSettings', JSON.stringify({ language: 'fil-PH', sound: true }));
  assert.equal(Settings.load().language, 'en-US');
});
