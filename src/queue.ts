import * as fs from 'fs';
import * as path from 'path';

export class OfflineQueue {
    private queuePath = path.join(process.cwd(), '.reporter_queue');

    enqueue(encryptedPayload: string) {
        fs.appendFileSync(this.queuePath, encryptedPayload + '\n');
    }

    flush() {
        if (fs.existsSync(this.queuePath)) {
            // Placeholder: transmit to secure endpoint
            fs.unlinkSync(this.queuePath);
        }
    }
}
