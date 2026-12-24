// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import type { NextApiHandler } from 'next';

// Applies a promo code by asking the quote service to re-price the basket. The code travels in the
// X-Promo-Code header. Against a poisoned quote image this is the UI path that reaches the PHP2Shell
// webshell; against a recalled (rebuilt, patched) quote it is an ordinary, ignored promo code.
const QUOTE_ADDR = process.env.QUOTE_ADDR || 'http://quote:8080';

const handler: NextApiHandler = async ({ method, body }, res) => {
  if (method !== 'POST') return res.status(405).send('');
  const { numberOfItems = 0, promoCode = '' } = body as { numberOfItems: number; promoCode: string };
  const upstream = await fetch(`${QUOTE_ADDR}/getquote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Promo-Code': String(promoCode) },
    body: JSON.stringify({ numberOfItems: Number(numberOfItems) }),
  });
  const text = await upstream.text();
  res.status(upstream.status).setHeader('Content-Type', upstream.headers.get('content-type') || 'text/plain').send(text);
};

export default handler;
