/**
 * Local, clearly fictional coupon reveal history for the Llama Points vault.
 *
 * Only the fact that a demo voucher was scratched is stored. No point balance,
 * coupon value or real-world reward is created or transferred here.
 */

import { useEffect, useRef, useState } from 'react'
import { VOUCHER_OFFERS, VOUCHER_OFFERS_BY_ID, type VoucherOffer } from '../data/vouchers'

export const VOUCHER_STORAGE_PREFIX = 'moneylama.vouchers.v1'

export interface VoucherState {
  version: 1
  ownerKey: string
  revealed: Record<string, string>
  createdAt: string
}

function getStorageKey(ownerKey: string): string {
  return `${VOUCHER_STORAGE_PREFIX}.${encodeURIComponent(ownerKey.trim().toLowerCase())}`
}

function createInitialVoucherState(ownerKey: string): VoucherState {
  return {
    version: 1,
    ownerKey,
    revealed: {},
    createdAt: new Date().toISOString(),
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function loadVoucherState(ownerKey: string): VoucherState {
  const fallback = createInitialVoucherState(ownerKey)
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(getStorageKey(ownerKey))
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.version !== 1 || parsed.ownerKey !== ownerKey) {
      return fallback
    }

    const revealed: Record<string, string> = {}
    if (isRecord(parsed.revealed)) {
      for (const offer of VOUCHER_OFFERS) {
        const value = parsed.revealed[offer.id]
        if (typeof value === 'string' && !Number.isNaN(new Date(value).getTime())) {
          revealed[offer.id] = value
        }
      }
    }

    return {
      version: 1,
      ownerKey,
      revealed,
      createdAt:
        typeof parsed.createdAt === 'string'
          ? parsed.createdAt
          : new Date().toISOString(),
    }
  } catch {
    return fallback
  }
}

function persistVoucherState(state: VoucherState) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(getStorageKey(state.ownerKey), JSON.stringify(state))
  } catch {
    // The modal still works for this session if local storage is unavailable.
  }
}

export function getVoucherCode(ownerKey: string, offer: VoucherOffer): string {
  const seed = `${ownerKey.trim().toLowerCase()}::${offer.id}`
  let hash = 2166136261
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }

  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let value = Math.abs(hash)
  let suffix = ''
  for (let index = 0; index < 4; index += 1) {
    suffix += alphabet[value % alphabet.length]
    value = Math.floor(value / alphabet.length)
  }

  return `${offer.codePrefix}-${offer.threshold}-${suffix}`
}

export function useVouchers(ownerKey: string) {
  const [state, setState] = useState<VoucherState>(() => loadVoucherState(ownerKey))
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    if (state.ownerKey !== ownerKey) {
      const next = loadVoucherState(ownerKey)
      stateRef.current = next
      setState(next)
      persistVoucherState(next)
      return
    }
    persistVoucherState(state)
  }, [state, ownerKey])

  const revealVoucher = (id: string): boolean => {
    const offer = VOUCHER_OFFERS_BY_ID[id]
    if (!offer) return false
    const current = stateRef.current
    if (current.revealed[id]) return false

    const next: VoucherState = {
      ...current,
      revealed: {
        ...current.revealed,
        [id]: new Date().toISOString(),
      },
    }
    stateRef.current = next
    setState(next)
    persistVoucherState(next)
    return true
  }

  return { state, revealVoucher }
}

export function nextVoucher(points: number): VoucherOffer | null {
  return VOUCHER_OFFERS.find((offer) => points < offer.threshold) ?? null
}
