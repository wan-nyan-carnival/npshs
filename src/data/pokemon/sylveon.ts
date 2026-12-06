const no = 26;

export default {
    id: "sylveon",
    name: "ニンフィア",
    en: "Sylveon",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "キノココ、ドダイトス",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5481",
              url: "https://www.youtube.com/watch?v=PgIOCia6br8",
            },
          ],
          steps: [
            { type: "text", content: "キノココを誘導しつつ、ニンフィアにオーブを当てて起こす。" },
            { type: "text", content: "座り込むランダムモーションを取ったところを撮影。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(1000)",
            position: "頭・首",
            friend: [""],
            others: "キノココ、ドダイトス、ビビヨン",
          },
          videos: [
            {
              name: "Ahidoki",
              score: "5641",
              url: "https://www.youtube.com/watch?v=GLhROocJ5mM",
            },
            {
              name: "Whom Snaps",
              score: "5559",
              url: "https://www.youtube.com/watch?v=YVocDtTaPH0",
            },
          ],
          steps: [
            { type: "text", content: "キノココを誘導しつつ、ニンフィアにオーブを当てて起こす。" },
            { type: "text", content: "サーチを使ったところを撮影。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "キノココ、ドダイトス",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5534",
              url: "https://www.youtube.com/watch?v=GPbrxbq9za0",
            },
          ],
          steps: [
            { type: "text", content: "キノココを誘導しつつ、ニンフィアにオーブを当てて起こす。" },
            { type: "text", content: "ニンフィアにサーチを3回使うと、くるくると走り回るのでそこを撮影する。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "ヘラクロス、ピチュー、サルノリ、スワンナ、ビッパ、ドダイトス",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5528",
              url: "https://www.youtube.com/watch?v=vqZSTXArECI",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "土の中にいるカイロスをサーチし、オーブを当てて飛び出させる。動き出したら再度サーチし、ヘラクロスを木から落とす。" },
            { type: "text", content: "ビッパの巣にいるビッパにリンゴをぶつけておくことで他のポケモン点増加。" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、眠っているニンフィアにオーブを当て、ピチューとサルノリにはサーチを使ってそれぞれ起こす。ピチューとサルノリをリンゴで誘導。" },
            { type: "text", content: "ヘラクロスとカイロスが喧嘩している時にメロディを流すとニンフィアが仲裁にくる。ニンフィアが近づいてきている間にヘラクロスにリンゴをぶつけて待機状態に、ヘラクロスを誘導して位置を調整。" },
            { type: "text", content: "仲裁後の喜んでいるニンフィアを撮影する。" },
            { type: "text", content: "ピチューたちにメロディで喜ぶモーション。イルミナ状態のスワンナが着水した後、スワンナにメロディを使用することで飛び立つイベント。" },
          ]
        }
      ],
    }
  };