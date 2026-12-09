const GHL_BASE = 'https://services.leadconnectorhq.com';
const GHL_VERSION = '2021-07-28';

const headers = pitKey => ({
  Authorization: `Bearer ${pitKey}`,
  Version: GHL_VERSION,
  'Content-Type': 'application/json',
  Accept: 'application/json',
});

// Leak finder submissions from the homepage: upsert the contact in GHL,
// tag it with the stage that leaks most, and attach the answers as a note.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'A valid email is required' }, { status: 400 });
  }

  const pitKey = process.env.GHL_PIT_KEY;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!pitKey || !locationId) {
    console.error('leak-finder: missing GHL credentials');
    return Response.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  const name = String(body.name || '').trim();
  const leak = String(body.leak || 'None');
  const answers = body.answers && typeof body.answers === 'object' ? body.answers : {};

  try {
    const upsert = await fetch(`${GHL_BASE}/contacts/upsert`, {
      method: 'POST',
      headers: headers(pitKey),
      body: JSON.stringify({
        locationId,
        email,
        firstName: name.split(' ')[0] || undefined,
        lastName: name.split(' ').slice(1).join(' ') || undefined,
        phone: String(body.phone || '').trim() || undefined,
        source: 'Leak Finder',
        tags: ['leak-finder', 'website-lead', `leak-${leak.toLowerCase()}`],
      }),
    });
    if (!upsert.ok) throw new Error(`GHL upsert ${upsert.status}: ${await upsert.text()}`);
    const data = await upsert.json();
    const contactId = data.contact?.id ?? data.id;
    if (!contactId) throw new Error('No contactId returned from GHL');

    const note = [
      'LEAK FINDER SUBMISSION',
      '',
      `Biggest leak: ${leak}`,
      '',
      `Attract: ${answers.attract ?? 'no answer'}`,
      `Convert: ${answers.convert ?? 'no answer'}`,
      `Retain: ${answers.retain ?? 'no answer'}`,
    ].join('\n');
    await fetch(`${GHL_BASE}/contacts/${contactId}/notes`, {
      method: 'POST',
      headers: headers(pitKey),
      body: JSON.stringify({ body: note }),
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error('leak-finder GHL push failed:', err);
    return Response.json({ error: 'Could not save' }, { status: 502 });
  }
}
