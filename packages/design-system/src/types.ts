import type { Id, Op } from '@graphprotocol/grc-20';

export type OmitStrict<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

export type Network = 'TESTNET' | 'MAINNET';

export type EntityItem = {
  readonly id: Id | string;
  readonly name: string;
  readonly ops?: Op[];
};
