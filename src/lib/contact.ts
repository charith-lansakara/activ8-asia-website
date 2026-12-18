// Contact + careers form helpers (Activ8 Asia)
// Post to the Express + Nodemailer API running on cPanel (api.activ8.asia).
// The endpoint is picked in the browser at runtime, so no NEXT_PUBLIC_ env var is needed
// (env vars are baked in at build time and can ship a stale localhost URL to the live site).

const API_DOMAIN = 'https://api.activ8.asia';
const LOCAL_API = 'http://localhost:3001';

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  /** Extra fields, shown in the email as "Label: value". Arrays show as tags. */
  extra?: Record<string, string | string[]>;
};

export type ContactResult = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
};

/** localhost → local API, any other host → live API */
const apiBase = () => {
  if (typeof window === 'undefined') return API_DOMAIN;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' ? LOCAL_API : API_DOMAIN;
};

export const getContactEndpoint = () => `${apiBase()}/api/contact`;
export const getCareersEndpoint = () => `${apiBase()}/api/careers`;
export const getGuideEndpoint = () => `${apiBase()}/api/guide`;
export const getNewsletterEndpoint = () => `${apiBase()}/api/newsletter`;

type ApiResponse = { ok?: boolean; message?: string; errors?: Record<string, string> } | null;

const toResult = async (res: Response, fallback: string): Promise<ContactResult> => {
  const data: ApiResponse = await res.json().catch(() => null);
  if (res.ok && data?.ok) return { ok: true, message: data.message || fallback };
  return {
    ok: false,
    message: data?.message || 'Something went wrong. Please try again.',
    errors: data?.errors,
  };
};

export async function sendContact(
  payload: ContactPayload,
  opts: { honeypot?: string; startedAt: number },
): Promise<ContactResult> {
  const endpoint = getContactEndpoint();
  console.log('[contact] POST', endpoint);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        website: opts.honeypot || '', // honeypot
        elapsed: Date.now() - opts.startedAt, // bot timing check
      }),
    });
    return await toResult(res, 'Thanks! Your message has been sent.');
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}

export type CareerApplicationPayload = {
  name: string;
  email: string;
  phone: string;
  position: string;
  message?: string;
};

/** Careers form: multipart/form-data with the CV attached (field name "cv") */
export async function sendCareerApplication(
  payload: CareerApplicationPayload,
  cv: File,
  opts: { honeypot?: string; startedAt: number },
): Promise<ContactResult> {
  const endpoint = getCareersEndpoint();
  console.log('[careers] POST', endpoint);

  const body = new FormData();
  body.append('name', payload.name);
  body.append('email', payload.email);
  body.append('phone', payload.phone);
  body.append('position', payload.position);
  body.append('message', payload.message || '');
  body.append('page', typeof window !== 'undefined' ? window.location.href : '');
  body.append('website', opts.honeypot || ''); // honeypot
  body.append('elapsed', String(Date.now() - opts.startedAt)); // bot timing check
  body.append('cv', cv, cv.name); // file last, after the text fields

  try {
    // no Content-Type header: the browser sets the multipart boundary itself
    const res = await fetch(endpoint, { method: 'POST', body });
    return await toResult(res, 'Thanks! Your application has been sent.');
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}

export type GuideResult = ContactResult & {
  /** true = the guide was emailed automatically; false = the team will send it */
  delivered?: boolean;
};

/** BPO Buyer's Guide form: emails the lead to the team and (if configured) the guide to the visitor */
export async function requestGuide(
  payload: { name: string; email: string },
  opts: { honeypot?: string; startedAt: number },
): Promise<GuideResult> {
  const endpoint = getGuideEndpoint();
  console.log('[guide] POST', endpoint);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        page: typeof window !== 'undefined' ? window.location.href : '',
        website: opts.honeypot || '', // honeypot
        elapsed: Date.now() - opts.startedAt, // bot timing check
      }),
    });
    const data: { ok?: boolean; delivered?: boolean; message?: string; errors?: Record<string, string> } | null =
      await res.json().catch(() => null);
    if (res.ok && data?.ok) return { ok: true, delivered: !!data.delivered, message: data.message || 'Thanks!' };
    return {
      ok: false,
      message: data?.message || 'Something went wrong. Please try again.',
      errors: data?.errors,
    };
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}

/** Footer newsletter sign-up */
export async function subscribeNewsletter(
  email: string,
  opts: { honeypot?: string; startedAt: number },
): Promise<ContactResult> {
  const endpoint = getNewsletterEndpoint();
  console.log('[newsletter] POST', endpoint);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        page: typeof window !== 'undefined' ? window.location.href : '',
        website: opts.honeypot || '', // honeypot
        elapsed: Date.now() - opts.startedAt, // bot timing check
      }),
    });
    return await toResult(res, 'Thanks for signing up!');
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}