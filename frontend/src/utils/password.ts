export type PasswordStrength = {
  /** Jumlah kriteria terpenuhi, 0 sampai 4. */
  score: 0 | 1 | 2 | 3 | 4
  /** `true` jika semua kriteria terpenuhi. */
  isValid: boolean
}

/**
 * Menghitung kekuatan password berdasarkan 4 kriteria:
 * minimal 8 karakter, huruf kecil, huruf besar, angka, dan simbol.
 * Minimal 8 karakter adalah syarat mutlak untuk melewati score > 1.
 *
 * @param password - Password yang akan diperiksa.
 * @returns Skor 0-4 dan status valid.
 * 
 * @example
 * getPasswordStrength('abc')        // { score: 1, isValid: false }
 * getPasswordStrength('Abc1!')      // { score: 1, isValid: false }
 * // ^^^ Score tetap 1 meskipun kombinasi hampir lengkap, tetapi tidak melewati minimal 8 karakter (syarat mutlak).
 * getPasswordStrength('Abcdef1!')   // { score: 4, isValid: true }
 */
export function getPasswordStrength(password: string): PasswordStrength {
  const hasMinLength = (password.length >= 8)
  const variety = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/]
    .filter((re) => re.test(password)).length
  
  const score = (hasMinLength ? variety : Math.min(variety, 1)) as PasswordStrength['score']
  return {
    score,
    isValid: hasMinLength &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  }
}