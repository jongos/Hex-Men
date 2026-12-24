import test from 'node:test'
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'
import { installRoot, run } from './hex-men.mjs'

function setup(t) {
  const root = fs.mkdtempSync(join(tmpdir(), 'hex-test-'))
  t.after(() => fs.rmSync(root, {recursive:true, force:true}))
  const dir = join(root, 'skills')
  const calls = []
  function fetch(p, dest) {
    calls.push(p.name)
    fs.mkdirSync(dest)
    fs.writeFileSync(join(dest, 'SKILL.md'), '---\nname: ' + p.skill.name + '\n---\n')
    fs.writeFileSync(join(dest, 'content'), String(calls.length))
    return String(calls.length)
  }
  return { root, dir, calls, fetch, invoke: (args, source = fetch) => run([...args, '--dir', dir], source) }
}

test('preview is offline and overlapping choices install once', t => {
  const {dir, calls, invoke} = setup(t)
  invoke(['install','all','--dry-run'])
  assert.equal(fs.existsSync(dir), false)
  invoke(['install','design','mojo-language'])
  invoke(['install','mojo'])
  assert.deepEqual(calls, ['Dazzler','Mojo'])
  assert.throws(() => invoke(['install','review','typo']), /Unknown skill/)
  assert.equal(calls.length, 2)
})

test('updates preserve previous contents and reject edits', t => {
  const {root,dir,invoke} = setup(t)
  invoke(['install','mojo'])
  const file = join(dir,'mojo-language','content')
  invoke(['update'])
  assert.equal(fs.readFileSync(file,'utf8'),'2')
  const backup = fs.readdirSync(root).find(f => f.startsWith('.hex-backup-'))
  assert.equal(fs.readFileSync(join(root,backup,'mojo-language','content'),'utf8'),'1')
  fs.writeFileSync(file,'local')
  assert.throws(() => invoke(['update','mojo']), /local edits/)
  assert.equal(fs.readFileSync(file,'utf8'),'local')
})

test('unmanaged skills survive and failed downloads do not activate partial bundles', t => {
  const {dir,invoke} = setup(t)
  fs.mkdirSync(join(dir,'mojo-language'), {recursive:true})
  assert.throws(() => invoke(['install','mojo']), /unmanaged/)
  assert.throws(() => invoke(['install','review'], (p,out) => {
    if (p.name === 'Longshot') throw Error('offline')
    fs.mkdirSync(out)
    fs.writeFileSync(join(out,'SKILL.md'),'---\nname: '+p.skill.name+'\n---\n')
    return '1'
  }), /offline/)
  assert.deepEqual(fs.readdirSync(dir), ['mojo-language'])
})

test('Incursion installs alone and once in all', t => {
  const {calls, invoke} = setup(t)
  invoke(['install', 'incursion'])
  assert.deepEqual(calls, ['Incursion'])
  const bundle = setup(t)
  bundle.invoke(['install', 'all', 'incursion'])
  assert.equal(bundle.calls.length, 7)
  assert.equal(bundle.calls.filter(name => name === 'Incursion').length, 1)
})

test('destinations belong to the invoking user or chosen project', t => {
  const {root, calls, fetch} = setup(t)
  const home = join(root, 'A different user')
  const project = join(root, 'A project', '.agents', 'skills')
  assert.equal(installRoot(undefined, home), join(home, '.agents', 'skills'))
  assert.equal(installRoot('~', home), home)
  for (const dir of ['~/.claude/skills', '~\\.claude\\skills']) {
    assert.equal(installRoot(dir, home), join(home, '.claude', 'skills'))
  }
  assert.equal(installRoot('.agents/skills', home), join(process.cwd(), '.agents', 'skills'))
  assert.equal(installRoot(project, home), project)
  assert.throws(() => installRoot(' ', home), /non-empty/)
  assert.throws(() => installRoot('~other/skills', home), /own home/)
  run(['install', 'all', '--dir', project], fetch)
  assert.equal(calls.length, 7)
  for (const {skill} of JSON.parse(fs.readFileSync(new URL('./catalog.json', import.meta.url))).projects) {
    if (skill) assert.ok(fs.existsSync(join(project, skill.name, 'SKILL.md')))
  }
  assert.equal(fs.existsSync(home), false)
})

test('CLI uses the current home even when the working directory differs', t => {
  const {root} = setup(t)
  const home = join(root, 'Test profile')
  const cli = fileURLToPath(new URL('./hex-men.mjs', import.meta.url))
  const preview = (...args) => execFileSync(process.execPath,
    [cli, 'install', 'incursion', '--dry-run', ...args],
    { cwd: root, encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home } })
  assert.ok(preview().includes(join(home, '.agents', 'skills', 'incursion')))
  assert.ok(preview('--dir', '~/.claude/skills').includes(join(home, '.claude', 'skills', 'incursion')))
  assert.ok(preview('--dir', '.agents/skills').includes(join(root, '.agents', 'skills', 'incursion')))
  assert.deepEqual(fs.readdirSync(root), [])
})
