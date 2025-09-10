/* ---------- mini test ---------- */
import { sendEmail } from './index.js';
import { log } from './utils/logger.js';

try {
  const res = await sendEmail({
    orgId: 'dummy_org',
    to: 'friend@example.com',
    subject: 'Step 7 public API',
    text: 'Sent via sendEmail()',
  });
  log(`✅ sendEmail() returned: ${JSON.stringify(res)}`);
} catch (err) {
  log(`❌ sendEmail() failed: ${err.message}`);
}

/* ---------- public exports ---------- */
export { sendEmail } from './api/send-email.js';