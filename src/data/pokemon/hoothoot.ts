const no = 21;

export default {
    id: "hoothoot",
    name: "ホーホー",
    en: "Hoothoot",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "コイキング、ピチュー、サルノリ、スワンナ、ビッパ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5595",
              url: "https://www.youtube.com/watch?v=9Rd36kCZFqM",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "ビッパの巣の頂点にリンゴをぶつけると、ビッパが顔を出す。" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、ピチューとサルノリにはサーチを使って起こす。" },
            { type: "text", content: "木の上にいるホーホーにメロディを使うと、2匹のホーホーが木の周りを飛んでから着地する。" },
            { type: "text", content: "近い方にいるホーホーを自身の方へ、ビッパの巣の前まで誘導する。ネオワン号が近づきすぎるとホーホーが逃げ出してしまうが、サーチを使うことでその動作を行わせないまま通過することができる。" },
            { type: "text", content: "ピチューとサルノリを誘導。メロディを使うと喜ぶ動作が発生。" },
            { type: "text", content: "ホーホーが驚いて目を覚ますランダムモーションを取ったところを撮影。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(550)",
            position: "胴",
            friend: [""],
            others: "コイキング、ピチュー、サルノリ、スワンナ、ビッパ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5170",
              url: "https://www.youtube.com/watch?v=F2xc7BSapPU",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "ビッパの巣の頂点にリンゴをぶつけると、ビッパが顔を出す。" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、ピチューとサルノリにはサーチを使って起こす。" },
            { type: "text", content: "木の上にいるホーホーにメロディを使うと、2匹のホーホーが木の周りを飛んでから着地する。" },
            { type: "text", content: "近い方にいるホーホーを自身の方へ、ビッパの巣の前まで誘導する。ネオワン号が近づきすぎるとホーホーが逃げ出してしまうが、サーチを使うことでその動作を行わせないまま通過することができる。" },
            { type: "text", content: "ピチューとサルノリを誘導。メロディを使うと喜ぶ動作が発生。" },
            { type: "text", content: "ホーホーにサーチを使ったところを撮影。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(1000)",
            position: "胴と胴の間",
            friend: ["ピジョット"],
            others: "ミツハニー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5434",
              url: "https://www.youtube.com/watch?v=Dd0RICjIJBY",
            },
          ],
          steps: [
            { type: "text", content: "分岐へと進み、タマゲタケたちが木の実を置いたあたりで、タマゲタケの上に乗っているタマゲタケにオーブを当てる。するとピジョットがフラワー付近に降りてくるので、そのタイミングのホーホーを後ろから撮影する。" },
            { type: "text", content: "ホーホーの横を通り過ぎる前にタマゲタケが所定の位置につくよう、後ろを向いてズームするなどの減速が必要。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "固定(950)",
            position: "胴",
            friend: ["ホーホー"],
            others: "スワンナ",
          },
          videos: [
            {
              name: "かける",
              score: "5536",
              url: "https://www.youtube.com/watch?v=QUnvdij_Qz8",
            },
          ],
          steps: [
            { type: "text", content: "木の上にいるホーホーにメロディを使うと、2匹のホーホーが木の周りを旋回する。この時のホーホーは通常ポーズ750点だが、稀に移動経路が変化するポーズ950点が発生する。" },
            { type: "text", content: "手前を飛んでいる方のホーホーがレアポーズを取った時を撮影する。おそらく両方のホーホーがレアポーズを取ることもあり得ると思うが、片方だけでも1～2％くらいの確率なので未確認。" },
            { type: "text", content: "イルミナ状態のスワンナが着水した後、スワンナにメロディを使うことで、スワンナたちが飛び立つイベントが発生。これを利用することで背景にスワンナを入れることができる。" },
          ]
        }
      ],
    }
  };