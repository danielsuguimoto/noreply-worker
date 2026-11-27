# No-reply email worker

This Cloudflare Email Worker rejects incoming email with the reason "This address does not accept incoming email." It does not send an automatic reply.

## Setup

1. Use Node.js 22.12 or later and run `npm install`.
2. Make sure your domain is on Cloudflare and Email Routing is enabled with its required DNS records.
3. Run `npm run deploy` and authenticate with Cloudflare if prompted.
4. In the Cloudflare dashboard, add an Email Routing rule for your no-reply address with the action **Send to a Worker** and select `noreply-worker`.

Route only your intended no-reply address to this worker. It rejects every email it receives, regardless of recipient.

## Local test

Run `npm run dev`, then send a test message to the local email handler:

```sh
curl -i -X POST 'http://localhost:8787/cdn-cgi/local/email?from=sender@example.com&to=noreply@example.com' \
  --data-binary $'From: sender@example.com\nTo: noreply@example.com\nSubject: Test\nMessage-ID: <test@example.com>\nMIME-Version: 1.0\nContent-Type: text/plain\n\nTest message'
```

The local handler should return HTTP 400 with the rejection reason. In production, Cloudflare rejects the message during SMTP delivery; the sending server decides how to notify the sender.
