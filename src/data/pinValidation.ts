import { birthdayConfig } from './birthdayConfig'

export function isBirthdayPinValid(value: string): boolean {
  return /^\d{4}$/.test(value) && value === birthdayConfig.pin
}
