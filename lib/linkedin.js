// Reads the small profile cookie (name + photo URL only; no access token is stored).
export function readProfile(request) {
  try {
    const raw = request.cookies.get('li_profile')?.value;
    return raw ? JSON.parse(Buffer.from(raw, 'base64url').toString()) : null;
  } catch {
    return null;
  }
}
