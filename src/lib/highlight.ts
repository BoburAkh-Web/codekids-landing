export type TokenKind = "text" | "key" | "string" | "call" | "note";
export interface Token {
  kind: TokenKind;
  text: string;
}

/** Guruhlar tartibi: izoh, matn, strelka, kalit so‘z, funksiya */
const pattern =
  /(\/\/.*|^\$)|("[^"]*"?)|(=>)|(<\/?[a-z][a-z0-9]*|\/?>|\b(?:const|let|for|if|else|new|await|async|return|import|from|throw)\b)|([\p{L}_]+(?=\())/gu;

/** Bitta qatorni brend ranglari uchun bo‘laklarga ajratadi. */
export function highlight(line: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  const push = (kind: TokenKind, text: string) => {
    if (text) tokens.push({ kind, text });
  };
  for (const match of line.matchAll(pattern)) {
    push("text", line.slice(last, match.index));
    const [, note, string, , key, call] = match;
    push(note ? "note" : string ? "string" : key ? "key" : call ? "call" : "text", match[0]);
    last = match.index + match[0].length;
  }
  push("text", line.slice(last));
  return tokens;
}

/** To‘q fondagi ranglar: hammasi brend palitrasidan */
export const tokenColor: Record<TokenKind, string> = {
  text: "#FFF7EC",
  key: "#FFC233",
  string: "#FFD98A",
  call: "#FFC233",
  note: "rgba(255,247,236,0.7)",
};
