import test from 'node:test';import assert from 'node:assert/strict';import {initial,addTask,toggle,remove,summary,parse,dayKey} from '../model.js';
test('create a task and trim title',()=>{const s=addTask(initial(),' Read ','x');assert.equal(s.tasks[0].title,'Read');assert.equal(addTask(s,'duplicate','x'),s);assert.equal(addTask(s,'  ','y'),s);});
test('daily completion does not affect other days',()=>{let s=addTask(initial(),'Read','x');s=toggle(s,'x','2026-01-01');assert.deepEqual(summary(s,'2026-01-01'),{done:1,total:1});assert.deepEqual(summary(s,'2026-01-02'),{done:0,total:1});assert.equal(summary(toggle(s,'x','2026-01-01'),'2026-01-01').done,0);});
test('remove task',()=>{assert.deepEqual(remove(addTask(initial(),'Read','x'),'x'),initial());});
test('storage recovery and date',()=>{assert.deepEqual(parse('bad'),initial());assert.deepEqual(parse(JSON.stringify(initial())),initial());assert.equal(dayKey(new Date(2026,0,2,10)),'2026-01-02');});
