/**
 * Llama Points voucher ladder.
 *
 * These vouchers and every coupon code are fictional demo rewards. They have no
 * cash value, are not redeemable and are not affiliated with the named brands.
 */

export interface VoucherOffer {
  id: string
  threshold: number
  partner: string
  title: string
  valueLabel: string
  description: string
  /** Two-character mark used instead of a trademarked logo. */
  mark: string
  codePrefix: string
  color: string
  softColor: string
}

export const VOUCHER_OFFERS: readonly VoucherOffer[] = [
  {
    id: 'amazon-100',
    threshold: 100,
    partner: 'Amazon',
    title: '₹50 shopping voucher',
    valueLabel: '₹50 off',
    description: 'A little treat for showing up and saving your first points.',
    mark: 'A',
    codePrefix: 'LLAMA-AMZ',
    color: '#ffb347',
    softColor: 'rgba(255,179,71,0.12)',
  },
  {
    id: 'flipkart-200',
    threshold: 200,
    partner: 'Flipkart',
    title: '₹100 shopping voucher',
    valueLabel: '₹100 off',
    description: 'Two hundred points of effort. A pretend shopping spree awaits.',
    mark: 'F',
    codePrefix: 'LLAMA-FLK',
    color: '#7ca8ff',
    softColor: 'rgba(124,168,255,0.12)',
  },
  {
    id: 'swiggy-500',
    threshold: 500,
    partner: 'Swiggy',
    title: '₹150 food voucher',
    valueLabel: '₹150 off',
    description: 'Celebrate a savings streak with a fictional comfort meal.',
    mark: 'S',
    codePrefix: 'LLAMA-SWG',
    color: '#ff9a62',
    softColor: 'rgba(255,154,98,0.12)',
  },
  {
    id: 'myntra-1000',
    threshold: 1000,
    partner: 'Myntra',
    title: '₹250 lifestyle voucher',
    valueLabel: '₹250 off',
    description: 'The top of the demo ladder. Style it, screenshot it, enjoy it.',
    mark: 'M',
    codePrefix: 'LLAMA-MYN',
    color: '#ff8da8',
    softColor: 'rgba(255,141,168,0.12)',
  },
] as const

export const VOUCHER_OFFERS_BY_ID = Object.fromEntries(
  VOUCHER_OFFERS.map((offer) => [offer.id, offer]),
) as Record<string, VoucherOffer>

export const VOUCHER_MAX_THRESHOLD = Math.max(
  ...VOUCHER_OFFERS.map((offer) => offer.threshold),
)

export const VOUCHER_FAKE_NOTICE =
  'Demo only: these vouchers and coupon codes are fictional, have no cash value and cannot be redeemed with Amazon, Flipkart, Swiggy, Myntra or any other brand.'
