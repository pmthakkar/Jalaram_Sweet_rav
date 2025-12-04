/**
 * Safe cleanup script
 * - Edit `candidates` array to add/remove file paths you consider unnecessary.
 * - Run: node scripts/cleanup-unused.js
 * - The script will show the list and ask for confirmation before deleting.
 */
const fs = require('fs')
const path = require('path')
const readline = require('readline')

const projectRoot = path.resolve(__dirname, '..')

// TODO: edit this list to match files you want to remove
const candidates = [
  // examples (update to actual unnecessary files in your repo)
  'src/views/tables/data-tables/basic/TableWithButtons.js',
  'src/views/apps/products/index.js',
  'src/views/apps/users/index.js',
  // add any other paths relative to project root
]

const absolutePaths = candidates.map(p => path.join(projectRoot, p))

console.log('Project root:', projectRoot)
console.log('\nFiles nominated for removal:')
absolutePaths.forEach((p, i) => console.log(`${i + 1}. ${p}`))

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
rl.question('\nProceed to delete these files? Type "yes" to confirm: ', answer => {
  rl.close()
  if (answer.trim().toLowerCase() !== 'yes') {
    console.log('Aborted. No files were deleted.')
    process.exit(0)
  }

  absolutePaths.forEach(p => {
    try {
      if (fs.existsSync(p)) {
        const stat = fs.lstatSync(p)
        if (stat.isDirectory()) {
          fs.rmSync(p, { recursive: true, force: true })
          console.log('Removed directory:', p)
        } else {
          fs.unlinkSync(p)
          console.log('Removed file:', p)
        }
      } else {
        console.log('Not found (skipped):', p)
      }
    } catch (err) {
      console.error('Failed to remove:', p, err.message)
    }
  })

  console.log('Cleanup complete.')
})
