// 記事の本文中の <div data-cta-mid="..."></div> を、コンパクトな案内（PR）に置き換える rehype プラグイン。
// 広告URLは src/data/site.ts の1か所で管理し、ここで id1 を付ける。計測画像はこの案内でだけ読み込む
// （同じ記事の下の案内では読み込まない。[...slug].astro を参照）。
import { CTA_MID } from '../data/cta-mid.mjs';
import { SITE, withId1 } from '../data/site.ts';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CORNERS = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';
const COND = '※専用ページから新規登録するともらえる3,000円分のクーポンを使った場合。1分100円の占い師なら最大30分、料金の高い占い師ではそれより短くなります。';

function html(id1) {
  const c = CTA_MID[id1];
  if (!c) throw new Error(`cta-mid: 未登録の id1 です: ${id1}`);
  const url = SITE.affiliate.coconalaUrl, px = SITE.affiliate.coconalaPixel;
  const btn = url
    ? `<a class="btn-cta" href="${esc(withId1(url, id1))}" rel="sponsored nofollow noopener" target="_blank">無料クーポンで占い師を探す</a>${px ? `<img class="a8px" src="${esc(px)}" width="1" height="1" alt="" loading="lazy">` : ''}`
    : '<span class="btn-cta is-disabled">ご案内の準備中です</span>';
  return `<aside class="cta cta-mini frame">${CORNERS}<span class="pr">PR</span><h3>${esc(c.heading)}</h3><p>${esc(c.text)}</p>${btn}<span class="cta-free-cond">${COND}</span></aside>`;
}

export default function rehypeCtaMid() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      for (const ch of node.children) {
        if (ch.type === 'raw' && ch.value.includes('data-cta-mid')) {
          const m = ch.value.match(/data-cta-mid="([A-Za-z0-9]+)"/);
          if (m) ch.value = html(m[1]);
        } else if (ch.type === 'element' && ch.properties && (ch.properties.dataCtaMid || ch.properties['data-cta-mid'])) {
          const id = ch.properties.dataCtaMid || ch.properties['data-cta-mid'];
          Object.assign(ch, { type: 'raw', value: html(String(id)), children: undefined, tagName: undefined, properties: undefined });
        } else walk(ch);
      }
    };
    walk(tree);
  };
}
