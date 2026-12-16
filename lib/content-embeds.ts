// 記事本文の Instagram の埋め込みを整える。
// CMS は 9:16 の枠（padding の div）に iframe を入れて書き出すが、Instagram の埋め込みは
// 「ヘッダー + 写真・動画 + フッター」で、高さが投稿ごとに違う（枠に合わず、白い余白とスクロールバーが出る）。
// 枠を外して .instagram-embed にし、高さは components/InstagramEmbeds.tsx が Instagram からの知らせで合わせる。
const IFRAME = String.raw`<iframe\b[^>]*\ssrc="(https://www\.instagram\.com/(?:p|reel)/[\w-]+/embed)[^"]*"[^>]*>\s*</iframe>`;
const OPEN = String.raw`<div\b[^>]*>\s*`;
const CLOSE = String.raw`\s*</div>`;
// 外側の div が 2 つ（9:16 の幅の枠 + padding の枠）・1 つ・無し の順に当てる
const PATTERNS = [
  new RegExp(OPEN + OPEN + IFRAME + CLOSE + CLOSE, "gi"),
  new RegExp(OPEN + IFRAME + CLOSE, "gi"),
  new RegExp(IFRAME, "gi"),
];
const DONE = "data-instagram-embed";

export function tidyInstagramEmbeds(html: string): string {
  let out = html;
  for (const pattern of PATTERNS) {
    out = out.replace(pattern, (match, src: string) =>
      match.includes(DONE)
        ? match
        : `<div class="instagram-embed"><iframe ${DONE} src="${src}" title="Instagram の投稿" scrolling="no" allowfullscreen loading="lazy"></iframe></div>`,
    );
  }
  return out;
}
