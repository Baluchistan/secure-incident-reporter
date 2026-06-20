import { Command } from 'commander';
import { SecureEnvelope } from './encryption';
import { OfflineQueue } from './queue';

const program = new Command();
const queue = new OfflineQueue();

program
  .name('reporter')
  .description('Secure CLI for incident reporting in hostile networks')
  .version('0.1.0');

program.command('report')
  .description('Encrypt and queue a report')
  .argument('<message>', 'The incident details')
  .action((message) => {
      const key = process.env.REPORT_KEY || 'default-fallback-key';
      const encrypted = SecureEnvelope.encrypt(message, key);
      queue.enqueue(encrypted);
      console.log('Report safely encrypted and queued offline.');
  });

program.parse();
