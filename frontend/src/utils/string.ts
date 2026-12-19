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