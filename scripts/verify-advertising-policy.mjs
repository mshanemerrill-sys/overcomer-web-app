import assert from 'node:assert/strict'
import fs from 'node:fs'
import ts from 'typescript'
import vm from 'node:vm'

const source = fs.readFileSync(new URL('../src/lib/advertisingPolicy.ts', import.meta.url), 'utf8')
function loadPolicy(env) {
  const out = {}
  const js = ts.transpileModule(source.replaceAll('import.meta.env', 'env'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS }
  }).outputText
  vm.runInNewContext(js, { exports: out, env })
  return out
}
const env = { VITE_ADS_ENABLED: 'true', VITE_ADSENSE_CLIENT_ID: 'test', VITE_ADSENSE_SLOT_ID: 'test' }
const policy = loadPolicy(env)
for (const surface of ['companion','journal','sos','recovery-exercise','mental-health','spiritual-warfare','community-testimony','auth','bible']) {
  assert.equal(policy.canRenderAd({ surface, isPlusSubscriber: false }), false, surface)
}
for (const surface of ['freedom','inspiration']) {
  assert.equal(policy.canRenderAd({ surface, isPlusSubscriber: true }), false)
  assert.equal(policy.canRenderAd({ surface }), false)
  assert.equal(policy.canRenderAd({ surface, isPlusSubscriber: false }), true)
  for (const disabled of [{...env,VITE_ADS_ENABLED:'false'}, {...env,VITE_ADSENSE_CLIENT_ID:''}, {...env,VITE_ADSENSE_SLOT_ID:''}]) {
    assert.equal(loadPolicy(disabled).canRenderAd({ surface, isPlusSubscriber:false }), false)
  }
}
assert.equal(policy.BLOCKED_AD_CATEGORIES.length, 11)
console.log('Advertising policy checks passed')
