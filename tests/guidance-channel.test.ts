import { strict as assert } from 'node:assert'
import { apply } from '../src/index.js'
import { channelGaps } from '../src/compat.js'

async function check() {
  const calls: string[] = []
  let handler: Function | undefined
  let legacy: Function | undefined
  let descriptions = 0
  let routeURL = 'https://dashscope.aliyuncs.com'
  const settings = {
    describe: () => {
      descriptions++
      return [{
        ns: 'llm-pi-ai',
        user: { providers: { local: { models: [{ id: 'missing' }] } } },
        value: { providers: { local: { baseURL: routeURL } } },
      }]
    },
    prepareDocument: async () => 'test.yml',
    register: () => ({ get: () => ({ entries: [] }) }),
  }
  const llm = { resolveModelInfo: async () => { calls.push('resolve'); return {} } }
  function mount(connection: object, hostSettings: object = settings) {
    const services = {
      connection, settings: hostSettings, llm,
      webServer: { register: (route: { handler: Function }) => { legacy = route.handler; calls.push('legacy') } },
    }
    const ctx = {
      get: (key: keyof typeof services) => services[key],
      inject: (_keys: string[], callback: Function) => callback(ctx),
      effect: (callback: Function) => callback(),
    }
    apply(ctx as unknown as Parameters<typeof apply>[0])
  }
  const rpc = { handle(channel: string, callback: Function) {
    assert.equal(channel, '/dsh-reasoning-effort')
    calls.push('rpc')
    handler = callback
  } }
  assert.deepEqual(channelGaps({connection: {rpc}, webServer: {register() {}}}), [])
  mount({ rpc })
  assert(handler)
  const payload = { provider: 'local', model: 'missing' }
  const owner = { principal: {kind: 'owner'} }
  const signal = new AbortController().signal
  for (const peer of [undefined, {principal:{kind:'guest'}}]) {
    for (const endpoint of ['store', 'diagnose']) assert.equal((await handler(endpoint,payload,signal,peer)).ok, false)
  }
  assert.equal((await handler('diagnose',{},signal,owner)).error.code, 'invalid-request')
  assert.deepEqual(calls, ['rpc'])
  const result = await handler('diagnose',payload,signal,owner)
  assert.equal(result.ok,true)
  assert.equal(result.value.needsGuide,true)
  assert.equal(result.value.reason,'missing')
  assert.equal(result.value.warning, 'developerRole')
  assert.equal(descriptions, 1)
  routeURL = 'https://example.invalid'
  const refreshed = await handler('diagnose',payload,signal,owner)
  assert.equal(refreshed.value.warning, null)
  assert.equal(descriptions, 2)
  mount({ rpc, requestRejection: () => 401 })
  assert(legacy)
  let status = 0
  await legacy({}, { writeHead: (code: number) => { status = code }, end() {} })
  assert.equal(status,401)
  assert.deepEqual(calls,['rpc','resolve','resolve','legacy'])
  assert.ok(channelGaps({connection:{},webServer:{register(){}}}).length)
  // Profile hosts have no settings.register. Read the effective row, including
  // inherited entries, once per diagnosis. Do not retain a stale override.
  const entry = { id: 'fixture', provider: 'local', model: 'missing', note: 'test', efforts: { off: null, high: 'high', max: 'max' } }
  let entries: unknown = [entry]
  let reads = 0
  mount({ rpc }, {
    ...settings, register: undefined,
    describe() {
      reads++
      return [
        { ns: 'reasoning-effort', user: {}, value: { entries } },
        { ns: 'llm-pi-ai', user: { providers: { local: { models: [{ id: 'missing' }] } } } },
      ]
    },
  })
  assert.deepEqual((await handler('store', {}, signal, owner)).value.entries, [entry])
  const guidance = (await handler('diagnose',payload,signal,owner)).value
  assert.equal(guidance.matched, true)
  assert.equal(guidance.modelIndent, 10)
  assert.deepEqual(guidance.expected, ['off', 'high', 'max'])
  assert.equal(reads, 2)
  entries = []
  assert.equal((await handler('diagnose',payload,signal,owner)).value.matched, false)
  entries = 'invalid'
  assert.deepEqual((await handler('store', {}, signal, owner)).value.entries, [])
  assert.equal((await handler('store', {}, signal, { principal: { kind: 'guest' } })).ok, false)
  assert.equal(reads, 4)
  console.log('✓ authenticated guidance RPC and legacy route')
}
check().catch(error => { console.error(error); process.exitCode = 1 })
