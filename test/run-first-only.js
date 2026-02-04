const { describe, it } = require('node:test');

const runFirstOnly = require('../index.js');

describe('run-first-only', () => {
  it('should only call callback once when serial', (t, done) => {
    let v = 0;
    const doThis = runFirstOnly(fn => {
      setTimeout(() => {
        fn(null, ++v);
      }, 5);
    });

    doThis((err, value) => {
      t.assert.ifError(err);
      t.assert.deepEqual(value, 1);

      doThis((err, value) => {
        t.assert.ifError(err);
        t.assert.deepEqual(value, 1);

        done();
      });
    });
  });

  it('should only call callback once when parallel', (t, done) => {
    const ITER = 5;
    let v = 0;
    let called = 0;

    const doThis = runFirstOnly(fn => {
      setTimeout(() => {
        fn(null, ++v);
      }, 5);
    });

    function callback(err, value) {
      t.assert.ifError(err);
      t.assert.deepEqual(value, 1);

      if (++called === ITER) {
        done();
      }
    }

    for (let i = 0; i < ITER; i++) {
      doThis(callback);
    }
  });
});
