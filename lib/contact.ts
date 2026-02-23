'use server';

export type ContactState = { ok: boolean; message: string };

export async function submitContact(formData: FormData): Promise<ContactState> {
  const name = (formData.get('name') as string)?.trim();
  const email = (formData.get('email') as string)?.trim();
  const company = (formData.get('company') as string)?.trim();
  const budget = (formData.get('budget') as string)?.trim();
  const message = (formData.get('message') as string)?.trim();

  if (!name || !email || !message) {
    return { ok: false, message: 'Please fill in name, email, and message.' };
  }

  const endpoint = process.env.FORMSPREE_ENDPOINT || process.env.CONTACT_FORM_ENDPOINT;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company: company || undefined,
          budget: budget || undefined,
          message,
        }),
      });
      if (!res.ok) throw new Error('Form submission failed');
      return { ok: true, message: 'Thanks! We\'ll reply within 24–48 hours.' };
    } catch (e) {
      return { ok: false, message: 'Something went wrong. Please try again or email us directly.' };
    }
  }

  // No endpoint: suggest mailto fallback (handled in UI)
  return { ok: false, message: 'MAILTO_FALLBACK' };
}
