import * as CryptoJS from 'crypto-js';

export class SecureEnvelope {
    static encrypt(payload: string, secretKey: string): string {
        return CryptoJS.AES.encrypt(payload, secretKey).toString();
    }

    static decrypt(ciphertext: string, secretKey: string): string {
        const bytes = CryptoJS.AES.decrypt(ciphertext, secretKey);
        return bytes.toString(CryptoJS.enc.Utf8);
    }
}
