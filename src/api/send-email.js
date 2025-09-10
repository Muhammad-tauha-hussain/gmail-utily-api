import { MimeBuilder } from '../gmail/mime-builder.js';
import { sendRawMessage } from '../gmail/client.js';
import { getGmailClient } from '../gmail/client.js';


export async function sendEmail(args) {
  const { orgId, connectionId, to, subject, text, html, attachments, headers } = args;

  // 1. pick connection (reuse existing helper)
  const client = await getGmailClient({ orgId, connectionId });

  // 2. build MIME
  const mime = new MimeBuilder({
    from: client.connDoc.defaultFrom,
    to,
    subject,
    text,
    html,
    attachments: attachments || [],
    headers,
  });
  const raw = mime.build();

  // 3. send
  const { messageId, threadId } = await sendRawMessage(raw);

  // 4. return public shape
  return { messageId, threadId, connectionId: client.connectionId };
}