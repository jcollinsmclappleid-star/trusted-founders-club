# Test site Couns

One-page counselling test site. It is closed to search on every host.

## Run locally

```bash
npm install
npm run dev
```

## Enquiry delivery

The form posts to `POST /api/enquiry`. This test site does not publish a phone number, email address, or other contact details. Leave the mail variables unset. If they are missing, the form says it cannot send. It does not report a false success, and it does not offer a fallback contact.

```bash
RESEND_API_KEY=
FROM_EMAIL=
CONTACT_TO=
```

Validation rejects a missing name, a bad email, a malformed phone number, and a message that is too short or too long. A hidden company field is discarded. More than five posts from the same address in ten minutes are refused.

## Indexing

Every page and asset is noindex on every host. The page metadata and the `X-Robots-Tag` header both send `noindex, nofollow, noarchive, nosnippet, noimageindex`. `robots.txt` disallows crawling. There is no sitemap and no canonical link.

## Notes

See `docs/current-site-audit.md` and `CONTENT_DECISIONS.md`.
