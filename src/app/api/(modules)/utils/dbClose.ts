import { closeDb } from './db';

async function main() {
  console.log('🚀 Application started');
}

function setupGracefulShutdown() {
  process.on('SIGINT', async () => {
    console.log('\n🔔 Received SIGINT – shutting down gracefully …');
    await closeDb();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    console.log('\n🔔 Received SIGTERM – shutting down gracefully …');
    await closeDb();
    process.exit(0);
  });

  process.on('SIGHUP', async () => {
    console.log('\n🔔 Received SIGHUP – closing DB before reload …');
    await closeDb();
    process.exit(0);
  });

  process.on('uncaughtException', async err => {
    console.error('❗ Uncaught exception:', err);
    await closeDb();
    process.exit(1);
  });

  process.on('unhandledRejection', async reason => {
    console.error('❗ Unhandled promise rejection:', reason);
    await closeDb();
    process.exit(1);
  });

  process.on('exit', code => {
    console.warn(
      `⚠️ Process exiting with code ${code} while DB still open. ` +
        `Attempting synchronous close…`,
    );
  });
}

setupGracefulShutdown();

main().catch(async err => {
  console.error('❌ Fatal error in main():', err);
  await closeDb();
  process.exit(1);
});
