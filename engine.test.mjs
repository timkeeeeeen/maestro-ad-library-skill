import {test} from 'node:test'
import assert from 'node:assert/strict'
import {check} from './skills/maestro-ad-library/scripts/check.mjs'
const a = {id:'1173696633', source_url:'https://www.linkedin.com/ad-library/detail/1173696633'}
const b = {id:'meta-1747947405706920', source_url:'https://www.facebook.com/ads/library/?id=1747947405706920'}
const c = {id:'google-CR09143405793117208577', source_url:'https://adstransparency.google.com/advertiser/AR14524217649920999425/creative/CR09143405793117208577'}
const d = {id:'tiktok-1855665513660578', source_url:'https://library.tiktok.com/ads/detail/?ad_id=1855665513660578'}
const items = [a,b,c,d]
const cite = r => r.id+' '+r.source_url
test('four platforms, string IDs, and CRLF',()=>assert.equal(check({items},items.map(cite).join('\r\n')).distinct,4))
test('a subset can pass',()=>assert.ok(check(items,cite(b)).valid))
test('duplicate references count once',()=>assert.deepEqual(check(items,cite(a)+'\n\n'+cite(a)).rows[1],{line:3,status:'repeat citation'}))
test('correct ID but wrong source',()=>assert.equal(check(items,a.id+' '+b.source_url).rows[0].status,'wrong URL for this ID'))
test('absent ad',()=>assert.equal(check([a],cite(b)).rows[0].status,'ID missing from sample'))
test('unknown URL form fails closed',()=>assert.throws(()=>check([{...b,source_url:b.source_url+'#x'}],cite(b))))
test('unexpected source host',()=>assert.throws(()=>check([{...a,source_url:a.source_url.replace('linkedin.com','linkedin.com.example.org')}],cite(a))))
test('trailing fields',()=>assert.equal(check(items,cite(a)+' extra').valid,false))
test('conflicting Google advertisers',()=>assert.throws(()=>check([c,{...c,source_url:c.source_url.replace('AR1','AR2')}],cite(c))))
test('no accidental precision loss',()=>assert.throws(()=>check([{...a,id:1173696633}],cite(a))))
test('empty inputs',()=>{assert.throws(()=>check([],cite(a)));assert.throws(()=>check(items,' '))})
