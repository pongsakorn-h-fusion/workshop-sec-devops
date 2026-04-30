const fs = require('node:fs/promises');
const path = require('node:path');

async function main() {
  const distDirectory = path.join(__dirname, '..', 'dist');
  const buildSummaryPath = path.join(distDirectory, 'build-summary.json');

  await fs.mkdir(distDirectory, { recursive: true });
  await fs.writeFile(
    buildSummaryPath,
    JSON.stringify(
      {
        name: 'workshop-security-devops',
        message: 'Hello World',
        generatedAt: new Date().toISOString()
      },
      null,
      2
    ) + '\n',
    'utf8'
  );

  console.log(`Build summary written to ${buildSummaryPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});