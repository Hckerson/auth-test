import { randomBytes } from 'node:crypto';
export function generateRandomKey(length:number) {
  try {
    const hex = randomBytes(length).toString('hex');
    return hex;
  } catch (error) {
    console.error('Error generating random bytes:', error);
    throw error;
  }
}
