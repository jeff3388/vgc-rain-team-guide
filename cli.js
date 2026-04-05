#!/usr/bin/env node
const args = process.argv.slice(2)

if (args.includes('--water-spout')) {
  const hpIdx = args.indexOf('--hp')
  const hp = parseInt(args[hpIdx + 1] || '100', 10)
  const bp = Math.floor(150 * hp / 100)
  const rainBp = Math.floor(bp * 1.5)
  console.log(`\nWater Spout at ${hp}% HP:`)
  console.log(`  Base Power (normal): ${bp}`)
  console.log(`  Base Power (rain):   ${rainBp} (equivalent)`)
} else if (args.includes('--thunder')) {
  console.log('\nThunder accuracy by weather:')
  console.log('  Normal:     70%')
  console.log('  Heavy Rain: 100% (no miss)')
  console.log('  Harsh Sun:  50%')
} else if (args.includes('--templates')) {
  console.log('\nRain Team Templates:')
  console.log('  #1 Kyogre Tailwind Rain    — Kyogre + Tornadus')
  console.log('  #2 Kyogre + Calyrex-Shadow — Kyogre + Calyrex-SR')
} else {
  console.log('Usage: node cli.js [--water-spout --hp <n> | --thunder | --templates]')
  console.log('\nExamples:')
  console.log('  node cli.js --water-spout --hp 100')
  console.log('  node cli.js --water-spout --hp 50')
  console.log('  node cli.js --thunder')
}
