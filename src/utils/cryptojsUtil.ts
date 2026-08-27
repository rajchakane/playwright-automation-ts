let cryptoJSUtil = require("crypto-js");

const SALT = process.env.SALT || "defaultSalt-cherry";


export function encrypt (text: string) {
    const cyphertext= cryptoJSUtil.AES.encrypt(text,SALT).toString();
    return cyphertext;
}

export function decrypt (CypherText: string) {
    const bytes = cryptoJSUtil.AES.decrypt(CypherText, SALT);
    const originaltext = bytes.toString(cryptoJSUtil.enc.Utf8);
    return originaltext;
}
 