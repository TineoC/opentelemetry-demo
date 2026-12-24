// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { useState } from 'react';
import { useCart } from '../../providers/Cart.provider';
import { t } from '../../utils/i18n';

const PromoCode = () => {
  const { cart: { items } } = useCart();
  const [code, setCode] = useState('');
  const [result, setResult] = useState<string>('');

  const apply = async () => {
    const numberOfItems = items.reduce((n, i) => n + i.quantity, 0);
    const res = await fetch('/api/promo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ numberOfItems, promoCode: code }),
    });
    const text = await res.text();
    try {
      const j = JSON.parse(text);
      setResult(j.output !== undefined ? String(j.output) : t('No discount for this code.'));
    } catch {
      setResult(t('No discount for this code.'));
    }
  };

  return (
    <div data-cy="promo-code" style={{ margin: '16px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label htmlFor="promo" style={{ fontWeight: 600 }}>{t('Promo code')}</label>
      <div style={{ display: 'flex', gap: 8 }}>
        <input id="promo" value={code} onChange={e => setCode(e.target.value)}
          placeholder={t('Promo code')} style={{ flex: 1, padding: 8 }} />
        <button type="button" onClick={apply} style={{ padding: '8px 16px' }}>{t('Apply')}</button>
      </div>
      {result && <pre data-cy="promo-result" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{result}</pre>}
    </div>
  );
};

export default PromoCode;
