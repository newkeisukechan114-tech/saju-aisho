// 相性診断（クンハプ）のページ用スクリプト
import { saju, mod, CORNERS, pillarHTML, barsHTML } from './saju-calc.js';
import { initBirthInputs } from './birth-input.js';
import { STEMS, STEM_KO, BRANCHES, BRANCH_KO, ANIMALS, EL, EL_VAR, stemEl, BRANCH_EL, STEM_INFO, STEM_SLUG, STEM_FULL } from '../data/saju-data.js';
import { ctaHTML, ctaMiniHTML, shareRowHTML, initShare } from './result-cta.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const AFF = document.getElementById('result')?.dataset.aff || '';
const PX = document.getElementById('result')?.dataset.px || '';
// A8の計測画像は、このページで1回だけ読み込む（もう一度占っても、2回目以降は付けない）
let pxLoaded = false;
const pxOnce = () => { if (pxLoaded || !PX) return ''; pxLoaded = true; return PX; };
function branchRel(a, b) {
  if (a === b) return 'same';
  if ((a + b) % 12 === 1) return 'rokugo';
  if (Math.abs(a - b) === 6) return 'chu';
  if (a % 4 === b % 4) return 'sango';
  return 'none';
}
function compat(A, B) {
  const out = [];
  let score = 62;
  const sa = A.day.s, sb = B.day.s, ea = stemEl(sa), eb = stemEl(sb);
  if (Math.abs(sa - sb) === 5) { score += 14; out.push({ h: '日主の結びつき', pill: ['good', '天干合'], t: `${STEMS[sa]}と${STEMS[sb]}は「天干合」の組み合わせ。ふたりの日主が結び合い、初対面から不思議と惹かれ合いやすい縁です。` }); }
  else if (ea === eb) { score += 5; out.push({ h: '日主の結びつき', pill: ['neutral', '比和'], t: `どちらも${EL[ea]}の日主。価値観が近く、友達のように並んで歩ける関係です。似た者どうしなので、譲り合いを意識すると長続きします。` }); }
  else if ((ea + 1) % 5 === eb) { score += 9; out.push({ h: '日主の結びつき', pill: ['good', '相生'], t: `あなたの${EL[ea]}が、お相手の${EL[eb]}を生み出す関係。あなたが支え、お相手が伸びていく形です。与えすぎて疲れないようにだけ気をつけて。` }); }
  else if ((eb + 1) % 5 === ea) { score += 9; out.push({ h: '日主の結びつき', pill: ['good', '相生'], t: `お相手の${EL[eb]}が、あなたの${EL[ea]}を生み出す関係。お相手に支えられて、あなたが自然体でいられる組み合わせです。` }); }
  else if ((ea + 2) % 5 === eb) { score -= 4; out.push({ h: '日主の結びつき', pill: ['care', '相剋'], t: `あなたの${EL[ea]}が、お相手の${EL[eb]}を抑える関係。刺激が強く惹かれ合う一方、あなたが主導権を握りすぎないことが鍵です。` }); }
  else { score -= 4; out.push({ h: '日主の結びつき', pill: ['care', '相剋'], t: `お相手の${EL[eb]}が、あなたの${EL[ea]}を抑える関係。お相手のペースに流されやすいので、自分の気持ちをこまめに言葉にしましょう。` }); }
  const br = branchRel(A.day.b, B.day.b);
  const brText = {
    rokugo: ['good', '六合', 10, '日支が「六合」。暮らしのリズムが自然と噛み合い、一緒にいて楽な関係です。同棲や結婚生活の相性も良好です。'],
    sango: ['good', '三合', 7, '日支が「三合」の仲間。同じ目標に向かうと強い結束が生まれます。ふたりで計画を立てるほど絆が深まります。'],
    chu: ['care', '冲', -9, '日支が「冲」。生活のペースがぶつかりやすい反面、惹かれる刺激も強い組み合わせです。休日の過ごし方を話し合っておくと安心です。'],
    same: ['neutral', '同じ日支', 3, '日支が同じ。感覚が似ていて安心感があります。慣れからマンネリになりやすいので、新しい体験を一緒に増やしましょう。'],
    none: ['neutral', '穏やか', 0, '日支どうしに強い作用はなく、穏やかな関係です。ゆっくり時間をかけて信頼を育てるタイプの縁です。']
  }[br];
  score += brText[2];
  out.push({ h: '暮らしのリズム', pill: [brText[0], brText[1]], t: `${BRANCHES[A.day.b]}と${BRANCHES[B.day.b]}。${brText[3]}` });
  const tr = branchRel(A.year.b, B.year.b);
  const ttxt = { rokugo: ['good','六合',4,'干支どうしが六合。家族や周りの人にも祝福されやすい組み合わせです。'], sango: ['good','三合',4,'干支どうしが三合。友人関係からも発展しやすい縁です。'], chu: ['care','冲',-4,'干支どうしが冲。育った環境や考え方の違いが出やすいので、違いを面白がるのがコツです。'], same: ['neutral','同じ干支',0,'同じ干支どうし。共通の話題が多く、打ち解けやすい関係です。'], none: ['neutral','穏やか',0,'干支どうしに強い作用はありません。'] }[tr];
  score += ttxt[2];
  out.push({ h: '干支（띠）の相性', pill: [ttxt[0], ttxt[1]], t: `${ANIMALS[A.year.b]}年と${ANIMALS[B.year.b]}年。${ttxt[3]}` });
  const lackA = EL.filter((_, i) => A.count[i] === 0), lackB = EL.filter((_, i) => B.count[i] === 0);
  const coverA = EL.filter((_, i) => A.count[i] === 0 && B.count[i] >= 2);
  const coverB = EL.filter((_, i) => B.count[i] === 0 && A.count[i] >= 2);
  score += Math.min(8, (coverA.length + coverB.length) * 4);
  let ct;
  if (coverA.length || coverB.length) {
    const parts = [];
    if (coverA.length) parts.push(`あなたに足りない「${coverA.join('・')}」をお相手が持っています`);
    if (coverB.length) parts.push(`お相手に足りない「${coverB.join('・')}」をあなたが持っています`);
    ct = parts.join('。') + '。一緒にいるほどバランスが整う、補い合いの関係です。';
  } else if (!lackA.length && !lackB.length) {
    ct = 'ふたりとも五行がそろっていて、それぞれが自立したバランスの良い関係です。';
  } else {
    ct = `${lackA.length ? `あなたは「${lackA.join('・')}」` : ''}${lackA.length && lackB.length ? '、' : ''}${lackB.length ? `お相手は「${lackB.join('・')}」` : ''}が少なめ。ふたりで同じものが欠けていないかを意識すると、すれ違いを防げます。`;
  }
  out.push({ h: '五行の補い合い', pill: [coverA.length || coverB.length ? 'good' : 'neutral', coverA.length || coverB.length ? '補い合い' : 'バランス'], t: ct });
  score = Math.max(48, Math.min(98, score));
  return { score, items: out };
}
function title(score) {
  if (score >= 90) return ['運命級の縁', '出会うべくして出会ったふたり。迷ったときほど、素直な気持ちが道を開きます。'];
  if (score >= 80) return ['惹かれ合うふたり', '自然と心が向き合う組み合わせ。小さな約束を守るほど、絆は確かなものになります。'];
  if (score >= 70) return ['育てるほど深まる縁', '時間をかけるほど良さが見えてくる関係。焦らず、言葉を交わす回数を増やしましょう。'];
  if (score >= 60) return ['違いを学び合う関係', '性質の違いが、お互いを成長させる組み合わせ。違いを責めずに面白がるのが鍵です。'];
  return ['試練を越えて結ばれる縁', 'ぶつかる場面もある分、乗り越えたときの結びつきは強い組み合わせです。'];
}

// 点数直後の案内の文章。境目は title() の称号の区分に合わせる（80点以上・60〜79点・60点未満）
function topCta(score) {
  if (score >= 80) return ['相性のよさを、次の一歩につなげるなら', '生まれ持った相性はよい組み合わせです。今のお相手の気持ちや、距離の縮め方は、占い師に状況を話して相談できます。'];
  if (score >= 60) return ['このふたりが、次に聞いておきたいこと', '合うところも、すれ違いやすいところもある組み合わせです。今の状況に合わせた関わり方を、占い師に相談できます。'];
  return ['点数だけでは、ふたりのことは決まりません', '違いがあるからこそ、関わり方が大切な組み合わせです。気になっていることを1つ、占い師に聞いてみませんか。'];
}

/* ---------- 画面の組み立て ---------- */
const $ = id => document.getElementById(id);
function panel(name, p) {
  return `<div class="panel frame">${CORNERS}<h3>${name}の四柱</h3>${pillarHTML(p)}<div class="dm">日主は <b>${STEMS[p.day.s]}（${STEM_KO[p.day.s]}）</b>　${STEM_INFO[p.day.s][0]}の${EL[stemEl(p.day.s)]}</div>${barsHTML(p.count)}<a class="dm-link" href="/articles/${STEM_SLUG[p.day.s]}/">${STEM_FULL[p.day.s]}の性格と恋愛傾向を読む →</a></div>`;
}
let lastText = '';
const MEANING = {
  '日主の結びつき': '日主は生まれた日の天干で、その人の本質を表します。ふたりの日主の関係は「心の相性」です。',
  '暮らしのリズム': '日支は「配偶者の座」とも呼ばれ、一緒に過ごす時間や暮らしたときの相性を表します。',
  '干支（띠）の相性': '生まれ年の干支（韓国では「띠」）は、家族や友人など周りとの関係、育った環境の相性を表します。',
  '五行の補い合い': '四柱の文字を木・火・土・金・水に分けたバランスです。足りない力を相手が持っているかを見ます。'
};
const EL_POWER = ['計画を立てて前に進む力', '気持ちを表に出す情熱', '信頼を積み重ねる安定感', 'けじめをつける決断力', '本音を打ち明ける柔らかさ'];
// 気をつけたいポイントと、占い師に聞くとよい質問
function cautions(A, B) {
  const pts = [];
  const sa = A.day.s, sb = B.day.s, ea = stemEl(sa), eb = stemEl(sb);
  if (Math.abs(sa - sb) === 5) pts.push(['相手に合わせすぎて、自分を見失いやすい', '天干合は引き合う力がとても強い組み合わせです。そのぶん、相手の予定や気分に合わせることが当たり前になりがちです。', '会う頻度や連絡のペースを、ときどき自分からも提案する', 'お相手は、私との関係をこの先どうしたいと思っている？']);
  else if (ea === eb) pts.push(['似た者どうしで、意地の張り合いになりやすい', '同じ五行のふたりは考え方が近い反面、ゆずれないポイントも同じです。小さな喧嘩が長引きやすい傾向があります。', '喧嘩をしたら、その日のうちに「ごめんね」を言う役を交代で決める', 'ふたりの関係では、どちらが歩み寄るとうまくいく？']);
  else if ((ea + 1) % 5 === eb) pts.push(['あなたが与える側に偏り、尽くし疲れしやすい', `あなたの${EL[ea]}がお相手の${EL[eb]}を育てる関係です。相手のためを思うほど、自分の気持ちを後回しにしがちです。`, 'してほしいことを、小さなことから言葉にして頼む', 'お相手は、私の支えをどう受け取っている？']);
  else if ((eb + 1) % 5 === ea) pts.push(['相手に頼りすぎて、受け身になりやすい', `お相手の${EL[eb]}があなたの${EL[ea]}を育てる関係です。居心地がいいぶん、関係の舵取りを相手任せにしがちです。`, '感謝を言葉にして、ときどきはデートの行き先をあなたが決める', 'お相手が本当は私に望んでいることは？']);
  else if ((ea + 2) % 5 === eb) pts.push(['あなたの言葉が、相手には強く響きやすい', `あなたの${EL[ea]}がお相手の${EL[eb]}を抑える関係です。悪気のない一言でも、お相手は萎縮してしまうことがあります。`, '気になることは1つずつ、良いところと一緒に伝える', 'お相手は、私といて無理をしていない？']);
  else pts.push(['相手のペースに押され、本音を飲み込みやすい', `お相手の${EL[eb]}があなたの${EL[ea]}を抑える関係です。嫌われたくない気持ちから、言いたいことを我慢しがちです。`, '伝えたいことは、先にメモにまとめてから話す', '私の気持ちを伝えるのに、いいタイミングはいつ？']);
  const br = branchRel(A.day.b, B.day.b);
  if (br === 'chu') pts.push(['生活のリズムや休日の過ごし方でぶつかりやすい', '日支の冲は、暮らしのペースが正反対になりやすい組み合わせです。会う時間帯や休日の使い方で不満がたまりがちです。', '「一緒に過ごす日」と「ひとりの日」を最初に決めておく', 'ふたりの関係が安定するのはいつ頃？']);
  else if (br === 'same') pts.push(['慣れからマンネリになりやすい', '同じ日支のふたりは安心感が大きい反面、刺激が少なくなりがちです。気づくと会話が減っていることも。', '月に1回は、ふたりとも初めての場所へ出かける', '関係をもう一歩進めるきっかけは何？']);
  else if (br === 'none') pts.push(['強い引力がないぶん、進展がゆっくりになりやすい', '日支どうしに強い作用がないため、どちらかが動かないと関係が止まりやすい組み合わせです。', '次に会う約束は、日にちまで具体的に自分から誘う', 'お相手との距離を縮めるには、何をすればいい？']);
  else pts.push(['居心地のよさで、関係が現状維持になりやすい', '日支の結びつきが良く一緒にいて楽なぶん、将来の話を先延ばしにしがちです。', '「1年後どうしていたいか」を、軽い雑談の形で話してみる', '結婚や将来について、お相手はどう考えている？']);
  const tr = branchRel(A.year.b, B.year.b);
  const common = EL.map((_, i) => i).filter(i => A.count[i] === 0 && B.count[i] === 0);
  if (common.length) { const i = common[0]; pts.push([`ふたりとも「${EL[i]}」が少なく、${EL_POWER[i]}が不足しがち`, `ふたりの四柱にどちらも${EL[i]}がないため、${EL_POWER[i]}を補い合えません。大事な場面で同じところでつまずきやすくなります。`, `${['ふたりの予定や目標を、カレンダーで共有する', '好きなところを、照れずに言葉で伝える日をつくる', '小さな約束を守ることを、ふたりで大事にする', '決めるべきことは、期限を決めて話し合う', '不安なことは、溜めずにその日のうちに話す'][i]}`, `ふたりに足りない${EL[i]}の力は、どうやって補えばいい？`]); }
  else if (tr === 'chu') pts.push(['家族や友人の意見で、気持ちが揺れやすい', '生まれ年の干支が冲のふたりは、育った環境や価値観の違いが出やすく、周りの声に左右されがちです。', '周りの意見より、ふたりで決めたことを優先すると約束しておく', '周りの反対や環境の違いは、どう乗り越えられる？']);
  else pts.push(['相性の良さに安心して、言葉が足りなくなりやすい', '全体のバランスが取れているふたりほど、「言わなくても分かる」と思いがちです。すれ違いは小さな言葉不足から始まります。', '「ありがとう」と「どう思う？」を、毎日1回は伝える', '今、お相手は私のことをどう思っている？']);
  return pts;
}
// 4つの観点をくわしく：解説の続き・日常での表れ方・うまくいくコツ
const GEN = ['木が燃えて火を生み出す', '火が燃えたあとの灰が土になる', '土の中から金属が生まれる', '冷えた金属の表面に水滴が生まれる', '水が木を育てる'];
const KOKU = ['木が根を張って土を締めつける', '火が金属を溶かす', '土が水をせき止める', '斧が木を切り倒す', '水が火を消す'];
const EL_TRAIT = ['向上心とやさしさ', '情熱と表現力', '安定感と包容力', '決断力と誠実さ', '知性と柔軟さ'];
const KYOKU = ['水', '金', '火', '木'];
function enrich(A, B, items) {
  const sa = A.day.s, sb = B.day.s, ea = stemEl(sa), eb = stemEl(sb);
  const na = `${STEMS[sa]}（${STEM_INFO[sa][0]}）`, nb = `${STEMS[sb]}（${STEM_INFO[sb][0]}）`;
  const d = {};
  if (Math.abs(sa - sb) === 5) d['日主の結びつき'] = [
    `あなたの${na}とお相手の${nb}は、陰と陽がぴたりと組み合わさるペアです。性格のタイプは違っていても、相手に足りないところを自分が自然に埋められるため、一緒にいるほど「この人といると落ち着く」と感じやすくなります。韓国では、こうしたご縁の深いふたりを「천생연분（天が定めた縁）」と表すこともあります。`,
    '連絡しようと思ったタイミングで相手からメッセージが届く、初めて会ったのに昔から知っていたような気がする、といった「縁を感じる出来事」が起こりやすい組み合わせです。',
    '引き合う力が強いぶん、言葉にしなくても通じると思い込みやすくなります。大事な気持ちほど、照れずに言葉で確かめ合いましょう。'];
  else if (ea === eb) d['日主の結びつき'] = [
    `あなたの${na}とお相手の${nb}は、どちらも${EL[ea]}の日主です。${sa === sb ? 'まったく同じ日主どうしなので、' : '陰と陽の違いはあっても、'}物事の感じ方や大切にしたいものがよく似ています。${EL[ea]}が持つ${EL_TRAIT[ea]}を、ふたりとも生まれつき備えています。`,
    '好きな食べ物や休日の過ごし方、笑うポイントが似ていて、会話が自然と弾みます。一方で、どちらも譲れないところが同じなので、意見がぶつかると平行線になりがちです。',
    '「決める役」を場面ごとに分けておくとスムーズです。たとえば、旅行の行き先はあなた、お店選びはお相手、のように役割を決めておきましょう。'];
  else if ((ea + 1) % 5 === eb) d['日主の結びつき'] = [
    `あなたの${na}とお相手の${nb}は、「${GEN[ea]}」ように、あなたがお相手を育てる相生の関係です。あなたの${EL_TRAIT[ea]}が、お相手の${EL_TRAIT[eb]}を引き出します。お相手はあなたといると、自分らしさを発揮しやすくなります。`,
    'お相手の悩みを聞いたり、背中を押したりする場面が多くなります。お相手もあなたを頼りにしていて、「あなたのおかげで頑張れる」と感じています。',
    '与えるばかりだと、あなたが疲れてしまいます。ときには「今日は話を聞いてほしい」と、あなたからも甘えてみましょう。'];
  else if ((eb + 1) % 5 === ea) d['日主の結びつき'] = [
    `お相手の${nb}とあなたの${na}は、「${GEN[eb]}」ように、お相手があなたを育てる相生の関係です。お相手の${EL_TRAIT[eb]}が、あなたの${EL_TRAIT[ea]}を引き出してくれます。あなたはお相手のそばで、肩の力を抜いて自然体でいられます。`,
    '落ち込んだときにさりげなく励まされたり、迷ったときに答えをくれたりと、お相手に支えられる場面が多い組み合わせです。',
    '支えてもらうことが当たり前にならないよう、「ありがとう」を言葉にしましょう。ときどきはあなたからデートを計画すると、関係のバランスが整います。'];
  else if ((ea + 2) % 5 === eb) d['日主の結びつき'] = [
    `あなたの${na}とお相手の${nb}は、「${KOKU[ea]}」ように、あなたがお相手を抑える相剋の関係です。相剋は悪い相性ではありません。お互いに刺激を与え合い、強く惹かれ合う組み合わせでもあります。ただ、あなたの${EL_TRAIT[ea]}が強く出ると、お相手は窮屈に感じることがあります。`,
    'あなたがリードし、お相手がついてくる形になりやすい関係です。あなたにとっては何気ない一言が、お相手には「責められた」と聞こえてしまうこともあります。',
    'お相手の意見を最後まで聞いてから話すだけで、関係はぐっと穏やかになります。指摘したいことは1つずつ、良いところと一緒に伝えましょう。'];
  else d['日主の結びつき'] = [
    `お相手の${nb}とあなたの${na}は、「${KOKU[eb]}」ように、お相手があなたを抑える相剋の関係です。相剋は悪い相性ではなく、強く惹かれ合う刺激的な組み合わせです。ただ、お相手の${EL_TRAIT[eb]}に押されて、あなたの${EL_TRAIT[ea]}が出しにくくなることがあります。`,
    'お相手のペースに合わせているうちに、言いたいことを飲み込んでしまう場面が増えがちです。お相手は、あなたが我慢していることに気づいていないかもしれません。',
    '「私はこう思う」と、主語を自分にして気持ちを伝える練習をしましょう。小さな希望から伝えていくと、お相手も受け止めやすくなります。'];
  const ba = A.day.b, bb = B.day.b, br = branchRel(ba, bb);
  const bn = `あなたの日支「${BRANCHES[ba]}（${ANIMALS[ba]}）」とお相手の日支「${BRANCHES[bb]}（${ANIMALS[bb]}）」`;
  d['暮らしのリズム'] = {
    rokugo: [`${bn}は、ふたつで1つの組をつくる六合の関係です。生活のリズムや心地よいと感じる距離感が似ていて、長い時間を一緒に過ごしても疲れにくい組み合わせです。同棲や結婚のあとに、相性の良さをいっそう実感しやすいタイプです。`, '家事の分担が自然と決まる、何も話さない時間も気まずくない、相手の体調の変化にすぐ気づく、といった場面に相性の良さが表れます。', '居心地が良いからこそ、相手がしてくれることを当たり前だと思わないように。小さなことにも「ありがとう」を伝え続けましょう。'],
    sango: [`${bn}は、三つで「${KYOKU[ba % 4]}」の力をつくる三合の仲間です。同じ方向を向いたときに、ひとりでは出せない大きな力を発揮できる組み合わせです。ふたりで何かに取り組むほど、絆が深まります。`, '旅行の計画を立てる、共通の趣味に打ち込む、将来のために一緒に貯金をする、といった「ふたりのプロジェクト」で特に盛り上がります。', '目標がないと、関係がなんとなく続くだけになりがちです。小さくてもいいので、ふたりで叶えたいことを1つ決めておきましょう。'],
    chu: [`${bn}は、十二支の円でちょうど向かい合う冲の関係です。生活のペースや大切にしたいことが正反対になりやすい一方で、自分にないものを持つ相手に強く惹かれる組み合わせでもあります。違いを知ったうえで付き合えば、お互いの世界を広げ合えます。`, '朝型と夜型、家で過ごしたい人と出かけたい人、というように過ごし方の好みが分かれやすく、休日の予定や連絡のペースで小さな不満がたまりがちです。', '「一緒に過ごす日」と「それぞれ好きに過ごす日」を最初に決めておくと、ぶつかる回数がぐっと減ります。'],
    same: [`${bn}は同じ十二支です。暮らしの感覚や心地よい距離感がよく似ているため、一緒にいると安心できる組み合わせです。説明しなくても分かってもらえることが多く、気を遣わずに過ごせます。`, '休日の過ごし方や食事の好みが合い、一緒に暮らしても大きな衝突は起こりにくい関係です。ただ、変化が少ないぶん、会話が減っていくことがあります。', '月に1回は、ふたりとも行ったことのない場所に出かけるなど、意識して新しい体験を増やしましょう。'],
    none: [`${bn}の間には、強く引き合う作用もぶつかり合う作用もありません。お互いのペースを尊重しながら、ゆっくり信頼を積み重ねていくタイプの関係です。`, '急に距離が縮まることは少ないものの、大きな喧嘩も起こりにくい穏やかな関係です。その反面、どちらかが動かないと関係が進みにくい面もあります。', '次に会う約束は「いつか」ではなく、日にちまで決めて誘いましょう。小さな約束の積み重ねが、ふたりの距離を縮めます。']
  }[br];
  const ya = A.year.b, yb = B.year.b, tr = branchRel(ya, yb);
  const yn = `${ANIMALS[ya]}年のあなたと${ANIMALS[yb]}年のお相手`;
  d['干支（띠）の相性'] = {
    rokugo: [`${yn}は、干支どうしが六合の関係です。韓国では結婚の前に「띠궁합（干支の相性）」を気にする家族も多く、六合は昔から歓迎されてきた組み合わせです。お互いの家族や友人にも受け入れられやすい関係です。`, '相手の家族と初めて会うときや、友人に紹介するときに、自然と打ち解けやすい傾向があります。', '周りに応援されやすいぶん、周りに気を遣いすぎないように。ふたりのペースを大切にしましょう。'],
    sango: [`${yn}は、干支どうしが三合の仲間です。育った環境や大切にしてきた価値観に共通点が多く、友人のような気楽さから関係を深めていける組み合わせです。`, '共通の知り合いが多かったり、似た趣味を持っていたりと、話題に困ることが少ない関係です。', '友人のような関係が心地よすぎて、恋人らしい時間が減っていないか、ときどき振り返ってみましょう。'],
    chu: [`${yn}は、干支どうしが冲の関係です。育った環境や家族の考え方が違うことが多く、当たり前だと思っていることが相手には新鮮に映ります。違いを面白がれれば、お互いの視野が広がる組み合わせです。`, 'お金の使い方や家族との距離感、記念日の祝い方など、育ちの違いが出る場面で意見が分かれやすくなります。', '「うちではこうだった」と話し合う時間をつくりましょう。違いを知るほど、相手への理解が深まります。'],
    same: [`${yn}は同じ干支です。同世代なら同じ時代の空気を吸って育っているため、懐かしい話題や価値観の共有がしやすい組み合わせです。`, '昔流行ったものの話で盛り上がるなど、共通の話題が多く、初対面でも打ち解けやすい関係です。', '似ているぶん、相手の新しい一面を見つけようとする気持ちを忘れずにいましょう。'],
    none: [`${yn}の干支には、強く引き合う作用もぶつかる作用もありません。家族や周りの影響を受けにくく、ふたりの気持ち次第で関係を育てていける組み合わせです。`, '周りの意見に左右されることが少なく、ふたりのペースで付き合いを進められます。', 'ふたりのことはふたりで決める関係です。大事なことほど、早めに話し合っておきましょう。']
  }[tr];
  const ca = EL.map((e, i) => `${e}${A.count[i]}`).join('・'), cb = EL.map((e, i) => `${e}${B.count[i]}`).join('・');
  const topA = A.count.indexOf(Math.max(...A.count)), topB = B.count.indexOf(Math.max(...B.count));
  d['五行の補い合い'] = [
    `五行の数は、あなたが${ca}、お相手が${cb}です。あなたは${EL[topA]}が最も多く${EL_TRAIT[topA]}に、お相手は${EL[topB]}が最も多く${EL_TRAIT[topB]}に恵まれています。${topA === topB ? 'ふたりとも同じ力が強いので、得意なことが重なり、同じ場面で力を発揮できます。' : '得意なことが違うので、場面によって頼れる人が入れ替わる関係です。'}`,
    `${topA === topB ? `どちらも${EL[topA]}の${EL_TRAIT[topA]}が強いため、ふたりでいると勢いがつきます。` : `${EL[topA]}の力が必要な場面ではあなたが、${EL[topB]}の力が必要な場面ではお相手が、自然と前に出る形になります。`}`,
    '相手の得意なことは素直に任せ、苦手なことは責めずに補い合いましょう。「ここはお願いね」と頼れる関係が、五行のバランスを整えます。'];
  return items.map(i => Object.assign({}, i, { more: d[i.h][0], scene: d[i.h][1], tip: d[i.h][2] }));
}
function render() {
  const ad = $('a-date').value, bd = $('b-date').value;
  const pa = ad.split('-').map(Number), pb = bd.split('-').map(Number);
  const ha = $('a-hour').value === '' ? null : Number($('a-hour').value);
  const hb = $('b-hour').value === '' ? null : Number($('b-hour').value);
  const A = saju(pa[0], pa[1], pa[2], ha), B = saju(pb[0], pb[1], pb[2], hb);
  const c = compat(A, B), t = title(c.score), pts = cautions(A, B);
  lastText = `【韓国式相性占い クンハプ】ふたりの相性は${c.score}点「${t[0]}」\nあなたの日主：${STEMS[A.day.s]}（${STEM_INFO[A.day.s][0]}）／お相手の日主：${STEMS[B.day.s]}（${STEM_INFO[B.day.s][0]}）\n\n誕生日を入れるだけで、ふたりの相性を無料で占えます▼\nhttps://saju-aisho.com/shindan/\n\n#サジュ #韓国占い #ソウルのサジュ恋愛相性占い`;
  $('result').innerHTML = `
    <div class="score-card frame">${CORNERS}
      <span class="tag">ふたりの相性</span>
      <div class="score gold-text">${c.score}<small>点</small></div>
      <h2>${t[0]}</h2><p>${t[1]}</p>
    </div>
    ${(([h, tx]) => ctaMiniHTML({ aff: AFF, px: pxOnce(), id1: 'shindantop', corners: CORNERS, heading: h, text: tx }))(topCta(c.score))}
    <div class="charts">${panel('あなた', A)}${panel('お相手', B)}</div>
    <div class="reading frame">${CORNERS}
      <div class="sec-head"><span class="en">Reading</span><h3>4つの観点で読み解く</h3></div>
      ${enrich(A, B, c.items).map(i => `<section><h4>${i.h}</h4><div class="rd"><span class="pill ${i.pill[0]}">${i.pill[1]}</span><p class="mean">${MEANING[i.h]}</p><p class="lead">${i.t}</p><p>${i.more}</p><dl><dt>日常ではこんな場面に</dt><dd>${i.scene}</dd><dt>うまくいくコツ</dt><dd>${i.tip}</dd></dl></div></section>`).join('')}
    </div>
    <div class="caution frame">${CORNERS}
      <div class="sec-head"><span class="en">Caution</span><h3>このふたりが気をつけたい3つのポイント</h3><p>相性に良い悪いはありません。つまずきやすい場所を先に知っておくと、ふたりの関係は長続きします。</p></div>
      <ol class="points">${pts.map((p, i) => `<li><span class="num">${['壹', '貳', '參'][i]}</span><div><h4>${p[0]}</h4><p>${p[1]}</p><p class="tip"><b>ふたりでできること</b>${p[2]}</p></div></li>`).join('')}</ol>
    </div>
    ${ctaHTML({ aff: AFF, px: '', id1: 'shindanbottom', corners: CORNERS, heading: 'このポイント、お相手の本当の気持ちは<br>占い師に直接聞けます', text: 'クンハプで分かるのは、ふたりが生まれ持った気質です。お相手が今どう感じているか、この先どう動けばいいかは、あなたたちの状況を聞いたうえで占い師が具体的に答えてくれます。', asks: pts.map(p => p[3]) })}
    ${shareRowHTML()}`;
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastText); $('copied').textContent = 'コピーしました。SNSに貼り付けてシェアできます。'; }
    catch (e) { $('copied').textContent = 'この画面ではコピーできませんでした。結果を長押しして選択してください。'; }
  });
  initShare(`ふたりの相性は${c.score}点「${t[0]}」でした。誕生日を入れるだけで、韓国式の相性占いが無料でできます▼\nhttps://saju-aisho.com/shindan/\n#サジュ #韓国占い`);
  $('save-img').addEventListener('click', () => saveImage({ score: c.score, t, A, B, items: c.items }));
  $('again').addEventListener('click', () => { $('form').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); });
  return true;
}

initBirthInputs(['a', 'b'], () => { $('err').textContent = ''; });
let busy = false;
$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (busy) return;
  if (!$('a-date').value || !$('b-date').value) { $('err').textContent = !$('a-date').value && !$('b-date').value ? 'ふたりの生年月日を選んでください。' : !$('a-date').value ? 'あなたの生年月日を選んでください。' : 'お相手の生年月日を選んでください。'; return; }
  $('err').textContent = '';
  busy = true;
  $('result').innerHTML = '<div class="loader frame" role="status"><span class="ring"><i></i></span><p>ふたりの四柱を読み解いています</p></div>';
  $('result').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  setTimeout(() => { render(); busy = false; $('result').scrollIntoView({ behavior: 'auto', block: 'start' }); }, reduce ? 0 : 1600);
});




/* ---------- 結果を画像で保存（生年月日は画像に入れない） ---------- */
const ELC = ['#5E9C80', '#C9665B', '#D3A64A', '#DCD8CC', '#6178AE'];
function wrapLines(ctx, text, maxW) {
  const out = []; let line = '';
  for (const ch of text) { if (ctx.measureText(line + ch).width > maxW && line) { out.push(line); line = ch; } else line += ch; }
  if (line) out.push(line); return out;
}
async function makeCard({ score, t, A, B, items }) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const SERIF = '"Shippori Mincho", "Hiragino Mincho ProN", serif', SANS = '"Zen Kaku Gothic New", "Hiragino Sans", sans-serif';
  try { await Promise.all(['700 64px "Shippori Mincho"', '500 32px "Zen Kaku Gothic New"'].map(f => document.fonts.load(f, '相性')));} catch (e) {}
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1b1622'); g.addColorStop(1, '#0c0b10');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const rg = x.createRadialGradient(W / 2, 420, 0, W / 2, 420, 420); rg.addColorStop(0, 'rgba(212,178,108,.22)'); rg.addColorStop(1, 'rgba(212,178,108,0)');
  x.fillStyle = rg; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(201,165,92,.55)'; x.lineWidth = 2; x.strokeRect(40, 40, W - 80, H - 80);
  x.strokeStyle = 'rgba(201,165,92,.25)'; x.strokeRect(56, 56, W - 112, H - 112);
  x.textAlign = 'center'; x.fillStyle = '#C9A55C';
  x.font = `500 30px ${SANS}`; x.fillText('韓国式 恋愛相性占い「クンハプ」', W / 2, 150);
  x.fillStyle = '#EEE7D7'; x.font = `500 34px ${SERIF}`; x.fillText('ふたりの相性', W / 2, 250);
  x.fillStyle = '#D4B26C'; x.font = `700 230px ${SERIF}`;
  const sw = x.measureText(String(score)).width; x.font = `700 70px ${SERIF}`; const uw = x.measureText('点').width;
  const left = W / 2 - (sw + 12 + uw) / 2; x.textAlign = 'left';
  x.font = `700 230px ${SERIF}`; x.fillText(String(score), left, 490);
  x.font = `700 70px ${SERIF}`; x.fillText('点', left + sw + 12, 490); x.textAlign = 'center';
  x.font = `700 64px ${SERIF}`; x.fillStyle = '#EEE7D7'; x.fillText(t[0], W / 2, 600);
  x.font = `400 30px ${SANS}`; x.fillStyle = 'rgba(238,231,215,.8)';
  wrapLines(x, t[1], 820).slice(0, 3).forEach((l, i) => x.fillText(l, W / 2, 670 + i * 46));
  // ふたりの日主
  const box = (cx, label, p) => {
    const s = p.day.s, c = ELC[stemEl(s)];
    x.strokeStyle = 'rgba(201,165,92,.5)'; x.lineWidth = 2; x.strokeRect(cx - 200, 830, 400, 250);
    x.fillStyle = '#C9A55C'; x.font = `500 28px ${SANS}`; x.fillText(label + 'の日主', cx, 880);
    x.fillStyle = c; x.font = `700 110px ${SERIF}`; x.fillText(STEMS[s], cx, 1000);
    x.fillStyle = '#EEE7D7'; x.font = `500 30px ${SERIF}`; x.fillText(`${STEM_INFO[s][0]}の${EL[stemEl(s)]}`, cx, 1052);
  };
  box(W / 2 - 220, 'あなた', A); box(W / 2 + 220, 'お相手', B);
  x.fillStyle = '#D4B26C'; x.font = `700 40px ${SERIF}`; x.fillText('×', W / 2, 970);
  // 4つの観点
  x.font = `500 22px ${SANS}`;
  const SHORT = { '日主の結びつき': '日主', '暮らしのリズム': '暮らし', '干支（띠）の相性': '干支', '五行の補い合い': '五行' };
  const pills = items.map(i => `${SHORT[i.h] ?? ''}：${i.pill[1]}`); const pw = 200, gap = 16, sx = W / 2 - (pills.length * pw + (pills.length - 1) * gap) / 2;
  pills.forEach((p, i) => { const px = sx + i * (pw + gap); x.strokeStyle = 'rgba(201,165,92,.6)'; x.beginPath(); x.roundRect ? x.roundRect(px, 1120, pw, 52, 26) : x.rect(px, 1120, pw, 52); x.stroke(); x.fillStyle = '#EEE7D7'; x.fillText(p, px + pw / 2, 1155); });
  x.fillStyle = 'rgba(238,231,215,.85)'; x.font = `500 28px ${SANS}`; x.fillText('誕生日を入れるだけで、無料で相性診断', W / 2, 1232);
  x.fillStyle = '#C9A55C'; x.font = `500 30px ${SERIF}`; x.fillText('ソウルのサジュ恋愛相性占い　saju-aisho.com', W / 2, 1280);
  return new Promise(r => cv.toBlob(r, 'image/png'));
}
async function saveImage(data) {
  const msg = $('copied'); msg.textContent = '画像を作っています…';
  try {
    const blob = await makeCard(data);
    const file = new File([blob], 'saju-aisho-kekka.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ files: [file], text: '誕生日を入れるだけで、ふたりの相性を無料で占えます▼\nhttps://saju-aisho.com/shindan/' }); msg.textContent = ''; return; }
      catch (e) { if (e.name === 'AbortError') { msg.textContent = ''; return; } }
    }
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'saju-aisho-kekka.png'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    msg.textContent = '画像を保存しました。SNSに投稿してシェアできます。';
  } catch (e) { msg.textContent = 'この画面では画像を作れませんでした。スクリーンショットをご利用ください。'; }
}
