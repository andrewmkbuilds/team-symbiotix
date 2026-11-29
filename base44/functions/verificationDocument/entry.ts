import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Private originals: they contain account numbers, personal contact details,
// signatures and ID references, so they are never exposed publicly.
const DOCS = {
  letter: 'mp/private/6adba6075f7855d37862e115/239a1147c1d149ec5053ef739d678b6c_letter.pdf',
  agreement: 'mp/private/6adba6075f7855d37862e115/d77ebcfee5193a389eea937411abc960_agreement.pdf',
};

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Sign in required' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Restricted to team admins' }, { status: 403 });

    const { doc } = await req.json().catch(() => ({}));
    const file_uri = DOCS[doc as keyof typeof DOCS];
    if (!file_uri) return Response.json({ error: 'Unknown document' }, { status: 400 });

    const { signed_url } = await base44.asServiceRole.integrations.Core.CreateFileSignedUrl({
      file_uri,
      expires_in: 120,
    });
    return Response.json({ signed_url });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}