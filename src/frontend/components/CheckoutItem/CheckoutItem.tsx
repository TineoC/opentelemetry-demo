// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import Image from 'next/image';
import { useState } from 'react';
import { CypressFields } from '../../utils/enums/CypressFields';
import { Address } from '../../protos/demo';
import { IProductCheckoutItem } from '../../types/Cart';
import ProductPrice from '../ProductPrice';
import * as S from './CheckoutItem.styled';
import { t } from '../../utils/i18n';

interface IProps {
  checkoutItem: IProductCheckoutItem;
  address: Address;
}

const CheckoutItem = ({
  checkoutItem: {
    item: {
      quantity,
      product: { picture, name },
    },
    cost = { currencyCode: 'USD', units: 0, nanos: 0 },
  },
  address: { streetAddress = '', city = '', state = '', zipCode = '', country = '' },
}: IProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <S.CheckoutItem data-cy={CypressFields.CheckoutItem}>
      <S.ItemDetails>
        {picture && <S.ItemImage src={`/images/products/${picture}`} alt={name} />}
        <S.Details>
          <S.ItemName>{name}</S.ItemName>
          <p>{t('Quantity:')} {quantity}</p>
          <p>
            {t('Total:')} <ProductPrice price={cost} />
          </p>
        </S.Details>
      </S.ItemDetails>
      <S.ShippingData>
        <S.ItemName>{t('Shipping Data')}</S.ItemName>
        <p>{t('Street:')} {streetAddress}</p>
        {!isCollapsed && <S.SeeMore onClick={() => setIsCollapsed(true)}>{t('See More')}</S.SeeMore>}
        {isCollapsed && (
          <>
            <p>{t('City:')} {city}</p>
            <p>{t('State:')} {state}</p>
            <p>{t('Zip Code:')} {zipCode}</p>
            <p>{t('Country:')} {country}</p>
          </>
        )}
      </S.ShippingData>
      <S.Status>
        <Image src="/icons/Check.svg" alt="check" height="14" width="16" /> <span>{t('Done')}</span>
      </S.Status>
    </S.CheckoutItem>
  );
};

export default CheckoutItem;
