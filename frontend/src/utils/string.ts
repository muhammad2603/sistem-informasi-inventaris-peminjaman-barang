import { parse } from 'tldts'
import validator from 'validator'

/**
 * Sensor string
 *
 * @param str - String yang akan disensor.
 * @param censorChar - Karakter yang digunakan untuk sensor kalimat. Default: `*`.
 * @param repeatCensorChar - Jumlah karakter sensor. Default: `5`.
 * @param startAt - Posisi awal kalimat yang akan disensor. Default: `2` (2 karakter setelah awal string).
 * @param endAt - Posisi akhir dari kalimat yang disensor. Default: `1` (1 karakter sebelum akhir string).
 * @returns Kalimat yang telah disensor.
 *
 * @example
 * censorString("Hello, World!")                // "He*****!"
 * censorString("Hello, World!", "%")           // "He%%%%%!"
 * censorString("Hello, World!", "%", 3)        // "He%%%!"
 * censorString("Hello, World!", "%", 3, 1)     // "H%%%!"
 * censorString("Hello, World!", "%", 3, 1, 2)  // "H%%%d!"
 */
export function censorString(
    str: string,
    censorChar: string = '*',
    repeatCensorChar: number = 5,
    startAt: number = 2,
    endAt: number = 1
): string {
    const length = str.length
    const endCensor = length - endAt
    const censoredPart = str.substring(startAt, endCensor)
    const censorChars = censorChar.repeat(repeatCensorChar)
    const censored = str.replace(censoredPart, censorChars)
    return censored
}

/**
 * Sensor identitas email (tanpa sensor domain).
 * 
 * @param email - Email yang disensor.
 * @returns Identitas email yang telah disensor.
 * 
 * @example
 * censorEmail('example@gmail.com')     // "ex*****e@gmail.com"
 * censorEmail('john_doe@yahoo.com')    // "jo*****e@yahoo.com"
 */
export function censorEmail(email: string): string {
    const separateEmail = email.split('@')
    const [identity, domain] = separateEmail
    const censoredEmail = censorString(identity)
    return censoredEmail + '@' + domain
}

/**
 * Menghitung kemunculan karakter didalam string.
 * 
 * @param str - String sebagai wadah pencarian.
 * @param find - Karakter yang akan dicari diwadah.
 * @param caseSensitive - Apakah pencarian mode sensitif? Jika `true`, pencarian dipengaruhi huruf besar dan kecil.
 * @returns Total karakter yang ditemukan didalam wadah string.
 * 
 * @example
 * countCharacter("Hello, World!", "l", false)     // 3
 * countCharacter("Hello, WorLd!", "l", true)      // 2
 */
export function countCharacter(str: string, find: string, caseSensitive: boolean = false): number {
    let total: number = 0
    for(const ch of str.split('')) {
        const isMatch = caseSensitive ? (ch === find) : (ch.toLowerCase() === find.toLowerCase())
        if(!isMatch) continue
        total += 1
    }
    return total
}

/**
 * Cek apakah email valid.
 * 
 * @param email - Email
 * @returns `true` sebagai valid, `false` sebagai invalid.
 */
export function isValidEmail(email: string): boolean {
    if(!validator.isEmail(email)) {
        return false
    }
    const domainPart = email.split('@')[1]
    const {domain, isIcann} = parse(domainPart)
    if(!domain || !isIcann) {
        return false
    }
    return true
}