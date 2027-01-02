// 記事の本文中に置く、コンパクトな案内（PR）。記事の本文に <div data-cta-mid="id1の値"></div> と書くと、
// ビルド時に src/lib/rehype-cta-mid.mjs がこの内容に置き換える。id1 は A8 の場所の計測用（半角英数字のみ）。
// slug：その記事のスラッグ。下の案内の id1 は「slug名から作った値 + bottom」（[...slug].astro）
export const CTA_MID = {
  fukuenmid: {
    slug: 'fukuen', bottom: 'fukuenbottom',
    heading: '相手の今の気持ちは、相性だけではわかりません',
    text: 'ふたりの縁の形はサジュで見られても、お相手が今どう思っているかや、連絡するタイミングは別のことです。迷っていることを、占い師に話して一緒に整理できます。',
  },
  kataomoimid: {
    slug: 'kataomoi', bottom: 'kataomoibottom',
    heading: '結果をもとに、どう近づくかを相談するなら',
    text: '相性の結果は、アプローチのしかたを考えるヒントです。相手との今の距離感や、次に何をすればいいかは、状況を話して占い師に相談できます。',
  },
  shitsurenmid: {
    slug: 'shitsuren-tachinaori', bottom: 'shitsurenbottom',
    heading: '気持ちを、だれかに聞いてもらいたいときは',
    text: '話すだけで、気持ちが少し整理できることもあります。家族や友人には話しにくいことを、占い師に聞いてもらうという方法もあります。',
  },
  aishowaruimid: {
    slug: 'aisho-warui', bottom: 'aishowaruibottom',
    heading: 'ふたりの間の「橋」を、一緒に考えてもらうなら',
    text: 'すれ違いやすいポイントがわかったら、次はふたりの今の状況に合わせた関わり方です。気になっていることを1つ、占い師に相談できます。',
  },
  fukuendenwamid: {
    slug: 'fukuen-denwa', bottom: 'fukuendenwabottom',
    heading: '聞きたいことが、ひとつ決まったら',
    text: '復縁の相談を受けている占い師を、口コミや1分の料金で比べて選べます。まずはクーポンの範囲で、決めた質問をひとつだけ聞いてみてください。',
  },
  denwahajimetemid: {
    slug: 'denwa-hajimete', bottom: 'denwahajimetebottom',
    heading: '流れがわかったら、占い師をのぞいてみる',
    text: '得意な相談内容や口コミ、1分の料金を見比べて、話してみたい占い師を探せます。聞きたいことをひとつ決めてから登録すると、クーポンの期限にもあわてません。',
  },
  denwakowaimid: {
    slug: 'denwa-kowai', bottom: 'denwakowaibottom',
    heading: 'まずは、口コミを読むだけでも大丈夫',
    text: '話し方の雰囲気は、占い師のプロフィールや口コミでわかります。合いそうな人が見つかってから、相談するかどうかを決めてください。',
  },
  kidokumushimid: {
    slug: 'kidoku-mushi-denwa', bottom: 'kidokumushibottom',
    heading: '待つあいだの気持ちを、だれかに聞いてもらうなら',
    text: '相手の連絡のくせがわかっても、待つ時間の不安は残るものです。恋愛の相談を受けている占い師を、口コミや1分の料金で比べて選べます。まずはクーポンの範囲で、聞きたいことをひとつだけ。',
  },
  nenmatsudenwamid: {
    slug: 'nenmatsu-denwa', bottom: 'nenmatsudenwabottom',
    heading: 'お正月休みに、話を聞いてもらうなら',
    text: '「今すぐ相談可能」の占い師を、口コミや1分の料金で比べて選べます。クーポンの期限は登録から1週間なので、相談したい日を決めてから登録してください。',
  },
  renrakumid: {
    slug: 'renraku-hetta', bottom: 'renrakubottom',
    heading: '連絡が減った理由を、ひとりで決めつける前に',
    text: '連絡のくせの違いはサジュで見られても、相手が今どう思っているかは、外からはわかりにくいものです。今の状況を話して、相手との向き合い方を占い師に相談できます。',
  },
  kokuhakumid: {
    slug: 'kokuhaku-susumanai', bottom: 'kokuhakubottom',
    heading: 'あと一歩をどう進めるか、相談するなら',
    text: 'ふたりの好意の出し方の違いがわかったら、次は今の関係をどう進めるかです。会っているときの様子や、気になっていることを話して、占い師に相談できます。',
  },
  yakusokumid: {
    slug: 'yakusoku-nagareru', bottom: 'yakusokubottom',
    heading: '「忙しい」の理由を、ひとりで考えこむ前に',
    text: '予定の立て方のくせはサジュで見られても、約束が流れる本当の理由や相手の今の気持ちは、外からはわかりにくいものです。今の状況を話して、占い師に相談できます。',
  },
  tsukaremid: {
    slug: 'issho-tsukareru', bottom: 'tsukarebottom',
    heading: 'しんどさの正体を、一緒に整理してもらうなら',
    text: 'ふたりの五行の違いがわかったら、次は今の関係とどう向き合うかです。どこまで合わせればいいか、どう話せばいいかを、占い師に相談できます。',
  },
  shoraimid: {
    slug: 'shorai-hagurakasu', bottom: 'shoraibottom',
    heading: 'はぐらかされる理由を、ひとりで決めつける前に',
    text: '将来の考え方のくせはサジュで見られても、相手が本当はどう考えているかは、外からはわかりにくいものです。今の状況を話して、話の切り出し方を占い師に相談できます。',
  },
  kenkamid: {
    slug: 'kenka-fueta', bottom: 'kenkabottom',
    heading: '仲直りのきっかけを、ひとりで探しつづける前に',
    text: 'ケンカのときのくせはサジュで見られても、相手が本当は何に怒っているのか、今どんな気持ちなのかは、外からはわかりにくいものです。今の状況を話して、仲直りのしかたを占い師に相談できます。',
  },
};
