import test from 'node:test';
import assert from 'node:assert/strict';
import {readCareer,recordMatch} from '../src/ui/career.js';
test('career records wins and losses across reads',()=>{let value;const storage={getItem:()=>value,setItem:(_,v)=>value=v};assert.deepEqual(readCareer(storage),{played:0,wins:0,xp:0});recordMatch(true,storage);recordMatch(false,storage);assert.deepEqual(readCareer(storage),{played:2,wins:1,xp:125});});
test('blocked storage does not break match completion',()=>{const storage={getItem(){throw Error()},setItem(){throw Error()}};assert.equal(recordMatch(true,storage).xp,100);});
