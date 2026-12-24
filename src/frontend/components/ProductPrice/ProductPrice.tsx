// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { Money } from '../../protos/demo';
import { formatMoney } from '../../utils/i18n';
import { CypressFields } from '../../utils/enums/CypressFields';

interface IProps {
  price: Money;
}

const ProductPrice = ({ price: { units, currencyCode, nanos } }: IProps) => {
  const total = units + nanos / 1000000000;

  return (
    <span data-cy={CypressFields.ProductPrice}>
      {formatMoney(total, currencyCode)}
    </span>
  );
};

export default ProductPrice;
