const no = 27;

export default {
    id: "shaymin",
    name: "シェイミ",
    en: "Shaymin",
    no,
    groups: ["公園", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "公園(昼) Lv1",
            pose: "固定(1950)",
            position: "頭",
            friend: [""],
            others: "なし",
          },
          videos: [
            {
              name: "Quentin",
              score: "6005",
              url: "https://www.youtube.com/watch?v=ZVVw-7bWcbs",
            },
          ],
          steps: [
            { type: "text", content: "右奥にあるフラワーを点灯すると、シェイミが左にあるフラワーへと移動する。" },
            { type: "text", content: "リンゴを1個与えてシェイミの向きを調整する。" },
            { type: "text", content: "左右に揺れるようなランダムモーションを取ったら、奥側に傾いているところを撮影する。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "公園(昼) Lv2",
            pose: "変動(2000)",
            position: "頭と頭の間",
            friend: ["サルノリ"],
            others: "",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "6309",
              url: "https://www.youtube.com/watch?v=ly5aR424h4g",
            },
          ],
          steps: [
            { type: "text", content: "右奥にあるフラワーを点灯すると、シェイミが左にあるフラワーへと移動する。" },
            { type: "text", content: "ピチューとサルノリがぶつかった後、喜んでいるシェイミにリンゴをぶつけて撮影。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "固定(1500)",
            position: "胴と胴の間",
            friend: ["ピチュー"],
            others: "ヒバニー、ニンフィア、ドダイトス、ミツハニー",
          },
          videos: [
            {
              name: "Herpingyoshi",
              score: "6171",
              url: "https://www.youtube.com/watch?v=-3C8ukWMbl0",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、眠っているニンフィアにオーブを当て、ピチューとサルノリにはサーチを使ってそれぞれ起こす。" },
            { type: "text", content: "花畑エリアに入ったらわずかに左を向き、ネオワン号を寄せる。その後ズームすることでこれ以上寄らない状態にできる。" },
            { type: "text", content: "眠っているシェイミを撮影。ミツハニーを誘導したり、ピチューにリンゴをぶつけるなどで他のポケモン点を増加できる。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(2000)",
            position: "頭と頭の間",
            friend: ["ヒバニー"],
            others: "サルノリ、ピチュー、キュワワー",
          },
          videos: [
            {
              name: "Dmo_1123",
              score: "6743",
              url: "https://www.youtube.com/watch?v=PSJHmeaOEY8",
            },
            {
              name: "黒歌鳥",
              score: "6739",
              url: "https://www.youtube.com/watch?v=hm2aiz_umHY",
            },
          ],
          steps: [
            { type: "text", content: "終盤の花畑エリアに入った直後、右方にあるフラワーを点灯することでキュワワーが集まり、リンゴで誘導できるようになる。これらを撮影地点まで連れていくことで他のポケモン点が増加。" },
            { type: "text", content: "左側、ヒバニーとサルノリがいる場所の近くに茂みがあり（サーチすると？？？と表示される）、この茂みにリンゴもしくはオーブを投げ入れることでピチューが飛び出し、コースの最後にあるフラワーに向けて走り出すイベントが発生。" },
            { type: "text", content: "フラージェス付近のフラワーを点灯させると、シェイミがピチューたちの場所に合流する。" },
            { type: "text", content: "シェイミのジャンプが頂点にきたところを撮影。シナジー先のヒバニーは前向きで笑うのと横向きで笑うのを繰り返すので、向きを良くするために前向きのタイミングを狙う。" },
          ]
        }
      ],
    }
  };