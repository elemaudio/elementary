/**
 * Type-level regression fixture for Node16 module resolution.
 *
 * Check with:
 *   tsc --noEmit -p tsconfig.node16.json
 *
 * See: https://github.com/elemaudio/elementary/issues/46
 */
import EventEmitter from '../src/Events.js';

const emitter = new EventEmitter();

emitter.on('meter', (data) => {
  const min: number = data.min;
  console.log(min);
});
