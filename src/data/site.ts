// サイト全体の設定。ここだけ直せば全ページに反映されます。
export const CATEGORIES = ['サジュの基本', '日主', '相性', '恋愛の悩み', '電話占い', '年運'] as const;

export const SITE = {
  name: 'ソウルのサジュ恋愛相性占い',
  nameSmall: 'ソウルのサジュ',
  nameMain: '恋愛相性占い',
  // 検索結果に出るトップページのタイトルと説明文
  topTitle: 'ソウルのサジュ恋愛相性占い｜韓国の四柱推命で相性診断',
  description:
    'ふたりの生年月日から、韓国の四柱推命「サジュ」で恋愛の相性を無料診断。日主・日支・干支・五行の4つの観点で相性を読み解き、ふたりが気をつけたいポイントもわかります。',
  // ドメイン取得後に astro.config.mjs の site と合わせて変更
  url: 'https://saju-aisho.com',
  // 運営者のニックネーム（本名でなくて大丈夫です）
  author: 'ソウルのサジュ恋愛相性占い 運営者',
  // お問い合わせ用のGoogleフォームのURL（未設定のあいだは「準備中」と表示）
  contactFormUrl: "", // 使っていません（お問い合わせはサイト内のフォーム）
  sns: {
    x: '', // 例: https://x.com/seoul_saju
    instagram: '', // 例: https://www.instagram.com/seoul_saju/
    threads: 'https://www.threads.com/@saju_aisho',
  },
  // A8.net で提携が承認されたら、ココナラ電話占いの広告リンクを入れる
  affiliate: {
    // A8.net 素材ID 031（テキスト）。リンク先と、成果計測用の1×1画像
    coconalaUrl: 'https://px.a8.net/svt/ejp?a8mat=4BES26+33C4G2+2PEO+BXYEA',
    coconalaPixel: 'https://www13.a8.net/0.gif?a8mat=4BES26+33C4G2+2PEO+BXYEA',
  },
  categories: CATEGORIES,
};

// 広告URL（px.a8.net）の末尾に、広告の場所を表す id1 を付ける（A8の仕様：半角英数字のみ・50バイト以内）。
// 計測画像（coconalaPixel）には付けない。生年月日・点数・診断結果は入れない。
export function withId1(url: string, id1?: string): string {
  if (!url || !id1) return url;
  if (!/^[A-Za-z0-9]{1,50}$/.test(id1)) throw new Error(`id1 は半角英数字50字以内にしてください: ${id1}`);
  return `${url}&id1=${id1}`;
}
