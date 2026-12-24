#!/usr/bin/env node
import * as fs from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { homedir, tmpdir } from 'node:os'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const catalog = JSON.parse(fs.readFileSync(new URL('./catalog.json', import.meta.url)))
const skills = catalog.projects.filter(p => p.skill)
const bundles = {
  design: ['dazzler', 'mojo'],
  review: ['spiral', 'longshot', 'shatterstar'],
  all: skills.map(p => p.name.toLowerCase())
}
const marker = '.hex-men.json'
function check(ok, message) {
  if (!ok) throw Error(message)
}

function digest(root) {
  const hash = createHash('sha256')
  function visit(dir) {
    for (const file of fs.readdirSync(dir).sort()) {
      if (dir === root && file === marker) continue
      const path = join(dir, file)
      const stat = fs.lstatSync(path)
      check(stat.isFile() || stat.isDirectory(), 'Unsupported link or special file: ' + path)
      hash.update(JSON.stringify([path.slice(root.length), stat.isFile(), stat.isFile() ? stat.size : 0]))
      if (stat.isDirectory()) visit(path)
      else hash.update(fs.readFileSync(path))
    }
  }
  visit(root)
  return hash.digest('hex')
}

function current(target, project) {
  const stat = fs.lstatSync(target, { throwIfNoEntry: false })
  if (!stat) return
  const file = join(target, marker)
  check(stat.isDirectory() && fs.lstatSync(file, { throwIfNoEntry: false })?.isFile(),
    'Refusing unmanaged installation: ' + target)
  const record = JSON.parse(fs.readFileSync(file))
  check(record.source === project.repository && record.hash === digest(target),
    'Source mismatch or local edits: ' + target)
  return record
}

function download(project, output) {
  const temp = fs.mkdtempSync(join(tmpdir(), 'hex-source-'))
  const git = (...args) => execFileSync('git', args, {
    cwd: temp, encoding: 'utf8', timeout: 180000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
  }).trim()
  try {
    const folder = 'skills/' + project.skill.name
    git('clone', '--quiet', '--depth=1', '--no-checkout', '--branch', project.default_branch, project.repository + '.git', '.')
    const tree = git('ls-tree', '-r', 'HEAD', '--', folder)
    check(tree && tree.split('\n').every(line => /^100(644|755) blob /.test(line)), 'Missing skill or unsupported Git entry: ' + folder)
    git('-c', 'core.autocrlf=false', 'checkout', 'HEAD', '--', folder)
    fs.cpSync(join(temp, folder), output, { recursive: true })
    return git('rev-parse', 'HEAD')
  } finally {
    fs.rmSync(temp, { recursive: true, force: true })
  }
}

export function installRoot(dir, home = homedir()) {
  if (dir === undefined) return join(home, '.agents', 'skills')
  check(dir.trim(), 'Provide a non-empty --dir path')
  if (dir === '~') return home
  if (/^~[\\/]/.test(dir)) return join(home, dir.slice(2).replaceAll('\\', '/'))
  check(!dir.startsWith('~'), 'Use ~/ for your own home or supply an explicit path')
  return resolve(dir)
}

export function run(args, fetchSkill = download) {
  const { positionals: [command = 'help', ...names], values } = parseArgs({
    args, allowPositionals: true, options: {
      dir: { type: 'string' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }
    }
  })
  if (values.help || ['help','list'].includes(command)) {
    console.log('hex-men install <skill|bundle> ... | update [skill|bundle ...] | list\nOptions: --dir PATH (default .agents/skills under your home folder)  --dry-run')
    for (const p of skills) console.log(p.name.toLowerCase(), '→', p.skill.name)
    for (const [name, list] of Object.entries(bundles)) console.log(name, '=', list.join(', '))
    console.log('Style Science is a toolkit: https://github.com/jongos/style-science#try-the-core')
    return
  }
  check(['install','update'].includes(command), 'Unknown command. Run hex-men list.')
  check(command === 'update' || names.length, 'Choose a skill or bundle. Run hex-men list.')
  const root = installRoot(values.dir)
  const selected = new Set()
  for (const raw of names) {
    const key = raw.toLowerCase()
    for (const name of Object.hasOwn(bundles, key) ? bundles[key] : [key]) {
      const p = skills.find(s => [s.name.toLowerCase(), s.skill.name].includes(name))
      check(p, 'Unknown skill: ' + name + '. Run hex-men list.')
      selected.add(p)
    }
  }
  if (!names.length) {
    for (const p of skills) {
      if (fs.existsSync(join(root, p.skill.name, marker))) selected.add(p)
    }
    if (!selected.size) console.log('No managed skills in', root)
  }
  const plan = []
  for (const p of selected) {
    const target = join(root, p.skill.name)
    const old = current(target, p)
    if (p.name === 'Colossus') console.log('Colossus skill only. Build the CLI separately:', p.getting_started)
    if (command === 'install' && old) {
      console.log('Already installed:', target)
      continue
    }
    check(command !== 'update' || old, 'Not installed: ' + target)
    console.log(command, p.repository, '→', target)
    plan.push({ p, target, old })
  }
  if (values['dry-run'] || !plan.length) return
  fs.mkdirSync(root, { recursive: true })
  const stage = fs.mkdtempSync(join(dirname(root), '.hex-stage-'))
  try {
    for (const item of plan) {
      const { p } = item
      const dir = join(stage, p.skill.name)
      const revision = fetchSkill(p, dir)
      const hash = digest(dir)
      const text = fs.readFileSync(join(dir, 'SKILL.md'), 'utf8')
      check(text.split(/\r?\n---\s*\r?\n/)[0].split(/\r?\n/).includes('name: ' + p.skill.name), 'Unexpected skill: ' + p.name)
      fs.writeFileSync(join(dir, marker), JSON.stringify({ source: p.repository, revision, hash }), { flag: 'wx' })
      Object.assign(item, { dir, revision, hash })
    }
    for (const { p, target, old, dir, revision, hash } of plan) {
      check(JSON.stringify(current(target, p)) === JSON.stringify(old), 'Installation changed: ' + target)
      if (old?.revision === revision && old.hash === hash) {
        console.log('Current:', p.name, revision)
        continue
      }
      let backup
      if (old) {
        backup = join(fs.mkdtempSync(join(dirname(root), '.hex-backup-')), p.skill.name)
        fs.renameSync(target, backup)
        console.log('Backup:', backup)
      }
      try {
        fs.renameSync(dir, target)
      } catch (error) {
        if (backup && !fs.existsSync(target)) fs.renameSync(backup, target)
        throw error
      }
      console.log('Installed:', p.name, revision)
    }
  } finally {
    fs.rmSync(stage, { recursive: true, force: true })
  }
}

import { parseArgs } from 'node:util'
if (process.argv[1] && pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url) {
  try { run(process.argv.slice(2)) }
  catch (error) { console.error(error.message); process.exitCode = 1 }
}
