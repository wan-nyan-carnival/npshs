const no = 19;

export default {
    id: "torterra",
    name: "ドダイトス",
    en: "Torterra",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1a.png`,
          info: {
            area: "抜け道(昼)",
            pose: "固定(500)",
            position: "胴",
            friend: ["ニンフィア"],
            others: "ビビヨン、キュワワー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5665",
              url: "https://www.youtube.com/watch?v=r9YpX8UI_48",
            },
          ],
          steps: [
            { type: "text", content: "ビビヨンをリンゴで集める。" },
            { type: "text", content: "ニンフィアにオーブを当てて起こす。" },
            { type: "text", content: "ドダイトスにリンゴをぶつけ、★2判定から★1判定に移行する部分を撮影することで向き点が増加。" },
            { type: "text", content: "オーブが切れたニンフィアにサーチを当てることで、他のポケモン点を稼ぐことができる。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke1b.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "固定(750)",
            position: "胴",
            friend: ["ニンフィア"],
            others: "ピチュー、サルノリ、ヒバニー、ドードリオ、ヘラクロス、ミツハニー",
          },
          videos: [
            {
              name: "Quentin",
              score: "5617",
              url: "https://www.youtube.com/watch?v=sXQiRu04YL0",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "土の中にいるカイロスをサーチし、オーブを当てて飛び出させる。動き出したら再度サーチし、ヘラクロスを木から落とす。（ヘラクロスを入れる場合）" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、眠っているニンフィアにオーブを当て、ピチューとサルノリにはサーチを使ってそれぞれ起こす。" },
            { type: "text", content: "ヘラクロスとカイロスが喧嘩している時にメロディを流すとニンフィアが仲裁にくる。ニンフィアが近づいてきている間にヘラクロスにリンゴをぶつけて待機状態に、そのままリンゴで花畑へ誘導していく。" },
            { type: "text", content: "ドードリオもリンゴで誘導。" },
            { type: "text", content: "眠っているドダイトスを撮影。" },
          ]
        },
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(550)",
            position: "胴",
            friend: ["ニンフィア"],
            others: "キノココ、ビビヨン、キュワワー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5760",
              url: "https://www.youtube.com/watch?v=D5oBS3A5qYo",
            },
          ],
          steps: [
            { type: "text", content: "ビビヨンをリンゴで集める。" },
            { type: "text", content: "ニンフィアにオーブを当てて起こす。" },
            { type: "text", content: "ドダイトスにリンゴをぶつけたところを撮影。" },
            { type: "text", content: "オーブが切れたニンフィアにサーチを当てることで、他のポケモン点を稼ぐことができる。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3a.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(1000)",
            position: "胴と頭の間",
            friend: ["ヒバニー"],
            others: "ピチュー",
          },
          videos: [
            {
              name: "Quentin",
              score: "5406",
              url: "https://www.youtube.com/watch?v=6biZqFHQaJk",
            },
          ],
          steps: [
            { type: "text", content: "樹のトンネルを越えた後、ドードリオがヒバニーとピチューを追い払うタイミングで、後ろを向いて時間を稼ぐ。" },
            { type: "text", content: "ドダイトスがヒバニーやピチューと喜んでいる瞬間に振り返って撮影する。" },
            { type: "text", content: "1回目の踏み付けは2回目と比べて向き点が20点ほど下がるが、大きさ点を稼ぎやすく、ピチューがランダムモーションを取る可能性もある。" },
            { type: "text", content: "稀に2回目の踏み付けが終わる前にヒバニーが逃げ出してしまう同期ズレが発生することがあり、これを利用すれば更なる他のポケモン点を稼ぐことができるかも？" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke3b.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "ニンフィア、ミツハニー、ヒバニー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5329",
              url: "https://www.youtube.com/watch?v=xYPh7__z7Eg",
            },
          ],
          steps: [
            { type: "text", content: "序盤にいるヒバニーにオーブを当てないようにすると、終盤の花畑に花をつけたドダイトスが出現。" },
            { type: "text", content: "ビッパの巣付近にいるニンフィアにオーブを当てて起こす。" },
            { type: "text", content: "花畑エリアに入ったら右寄せしてからズームし、ミツハニーをリンゴで誘導。" },
            { type: "text", content: "茂みにいるニンフィアにリンゴを当て、飛び出させる。その後リンゴで誘導。" },
            { type: "text", content: "ドダイトスにリンゴを当てた後、サーチを使ってミツハニーの向きやニンフィアのポーズ変更を調整し、撮影する。" },
            { type: "text", content: "ドダイトス上方にある花まで写りこむように撮影する必要がある。ドダイトスが完全にフラワーに到達してしまうと★4判定となる。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke3c.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "ミツハニー、ビークイン、モジャンボ",
          },
          videos: [
            {
              name: "Quentin",
              score: "5325",
              url: "https://www.youtube.com/watch?v=zKpREL9T22w",
            },
          ],
          steps: [
            { type: "text", content: "カイロスの前にいるヤミカラス2匹にオーブを当てると、ヤミカラスたちがピジョットの元へ向かう。" },
            { type: "text", content: "ピジョットがヤミカラスによって追い立てられた後、巣の根本にオーブを投げてコイキングを出現させる。" },
            { type: "text", content: "コイキング到達前にフラワーを点灯させ各ポケモンを起こしておき、コイキングが去るタイミングで再度フラワーを点灯させて各ポケモンを喜ばせる。ドダイトスを撮影。" },
          ]
        },
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4a.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: ["ニンフィア"],
            others: "ピチュー、サルノリ、ヒバニー、ドードリオ、ミツハニー、ヘラクロス",
          },
          videos: [
            {
              name: "Quentin",
              score: "5588",
              url: "https://www.youtube.com/watch?v=Z-_20spAclo",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "土の中にいるカイロスをサーチし、オーブを当てて飛び出させる。動き出したら再度サーチし、ヘラクロスを木から落とす。（ヘラクロスを入れる場合）" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、眠っているニンフィアにオーブを当て、ピチューとサルノリにはサーチを使ってそれぞれ起こす。" },
            { type: "text", content: "ヘラクロスとカイロスが喧嘩している時にメロディを流すとニンフィアが仲裁にくる。ニンフィアが近づいてきている間にヘラクロスにリンゴをぶつけて待機状態に、そのままリンゴで花畑へ誘導していく。" },
            { type: "text", content: "ドードリオもリンゴで誘導。" },
            { type: "text", content: "眠っているドダイトスにリンゴをぶつけるとあくびをすることがあり、その瞬間を撮影する。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke4b.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(1000)",
            position: "頭と頭の間",
            friend: ["ドードリオ"],
            others: "ピチュー、ヒバニー、ドダイトス",
          },
          videos: [
            {
              name: "Milc",
              score: "",
              url: "https://x.com/StrawberryMilc/status/1633444642678247426",
            },
          ],
          steps: [
            { type: "text", content: "ドダイトスがドードリオを威嚇しているところを撮影。" },
          ]
        },
      ],
    }
  };