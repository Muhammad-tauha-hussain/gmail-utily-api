// Returns a dummy connection doc that matches the brief example
export const fakeConnectionDoc = {
  type: 'gmail',
  status: 'ACTIVE',
  userEmail: 'connected-user@example.com',
  oauth: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri: process.env.GOOGLE_REDIRECT_URI,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },
  scopes: ['gmail.send', 'gmail.modify', 'gmail.readonly', 'gmail.labels'],
  defaultFrom: { email: 'connected-user@example.com', name: 'Org Mailer' },
  labelMapping: { outbound: 'MISHE/Outbound', inbound: 'MISHE/Inbound' },
  sync: { enabled: true, mode: 'poll', historyId: '123' },
};

export class FirestoreStub {
  doc() { return { get: async () => ({ exists: true, data: () => fakeConnectionDoc }) }; }
  collection() {
    return {
      where: () => ({
        where: () => ({
          limit: () => ({
            get: async () => ({ empty: false, docs: [{ id: 'fakeConn', data: () => fakeConnectionDoc }] }),
          }),
        }),
      }),
    };
  }
}