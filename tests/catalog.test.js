import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {score,filterApps} from '../dist/model.js';
const c=JSON.parse(readFileSync(new URL('../dist/data/catalog.json',import.meta.url)));
test('retains app and specification inventory',()=>{assert.equal(c.apps.length,21);assert.equal(new Set(c.apps.map(a=>a.id)).size,21);assert.equal(c.specifications.length,3);assert.equal(c.specifications[0].journeys.length,50);assert.equal(c.apps.filter(a=>a.url).length,6)});
test('all previous results and scores are removed',()=>{assert.equal(c.snapshotAt,null);for(const a of c.apps){assert.equal(a.qa,null);assert.equal(a.builderEvidence,null);assert.equal(score(a,c.specifications.find(s=>s.id===a.specId)),null);for(const key of ['runs','findings','bugs','completedJourneys','authoredJourneys'])assert.equal(a[key],undefined)}assert.doesNotMatch(JSON.stringify(c),/run-mx|journey-mx|bug-mx|app\.replay\.io\/recording/)});
test('project references remain independently of results',()=>{assert.equal(c.apps.filter(a=>a.qaProject).length,3);for(const a of c.apps.filter(a=>a.qaProject))assert.match(a.qaProject.url,/^https:\/\/qa\.replay\.io\/p\//)});
test('result filters and missing values are honest',()=>{assert.equal(filterApps(c.apps,{status:'tested'}).length,0);assert.equal(filterApps(c.apps,{status:'deployed'}).length,6);assert.equal(filterApps(c.apps,{status:'planned'}).length,15)});
