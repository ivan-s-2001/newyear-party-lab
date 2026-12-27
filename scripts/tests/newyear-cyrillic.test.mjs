import test from 'node:test';
import assert from 'node:assert/strict';
import { serverGame } from '../../vendor-games/zeichnen-und-erraten/dist/server/index.js';
import { manifest } from '../../vendor-games/zeichnen-und-erraten/dist/manifest.js';
import { drawingWordPool } from '../../vendor-games/zeichnen-und-erraten/dist/server/words.js';
import { terms } from '../../vendor-games/pantomime/dist/terms.js';
const context = {roomCode:'TEST',roundNumber:1,now:1000,deltaMs:0,language:'en',theme:'light',selectedGame:manifest,previousRound:null,roomSettings:{},players:['a','b','c','d','e'].map(id=>({id,name:id,score:0,color:'#234567',isReady:false,connected:true}))};
test('Russian guesses are not all treated as equal; correct guess and ё/е work',()=>{
 const s=serverGame.startRound(serverGame.createInitialState(context),context);
 assert.match(s.secretWord,/\p{Script=Cyrillic}/u);
 const p=context.players.find(x=>x.id!==s.drawerPlayerId);
 const wrong=serverGame.handleInput(s,{type:'guess:submit',playerId:p.id,guess:'абсолютно другой ответ',sentAt:1001},context);
 assert.notEqual(wrong.phase,'locked');
 assert.equal(wrong.guesses.at(-1).correct,false);
 const right=serverGame.handleInput(wrong,{type:'guess:submit',playerId:p.id,guess:s.secretWord.toUpperCase().replaceAll('Ё','Е'),sentAt:1002},context);
 assert.equal(right.phase,'locked');assert.equal(right.guesses.at(-1).correct,true);
});
test('Original winter content is unique and distinct adult packs exist',()=>{
 for(const category of ['standard','adult']) {
  const words=drawingWordPool('en',category);assert.ok(words.length>=30);assert.equal(new Set(words).size,words.length);
  const prompts=terms.filter(t=>t.category===category);assert.ok(prompts.length>=30);assert.equal(new Set(prompts.map(t=>t.en)).size,prompts.length);
 }
});
