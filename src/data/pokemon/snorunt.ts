const no = 171;

export default {
    id: "snorunt",
    name: "ユキワラシ",
    en: "Snorunt",
    no,
    groups: ["雪原", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "雪原(昼) Lv2",
            pose: "変動(550)",
            position: "顔",
            friend: [""],
            others: "バイバニラ、ユキワラシ",
          },
          videos: [
            {
              name: "Quentin",
              score: "5022",
              url: "https://www.youtube.com/watch?v=Gii-5X5ymtQ",
            },
          ],
          steps: [
            { type: "text", content: "分岐を2回選択。ユキワラシを出口の方へと誘導し、左右を見渡すランダムモーションを撮影する。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2a.png`,
          info: {
            area: "雪原(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "ユキワラシ、グラエナ、ウォーグル",
          },
          videos: [
            {
              name: "Quentin",
              score: "5196",
              url: "https://www.youtube.com/watch?v=7l7bpfHYK8w",
            },
          ],
          steps: [
            { type: "text", content: "右側の倒木のそばにいるグラエナにリンゴをぶつけ、メロディを聞かせて群れに合流させる。" },
            { type: "text", content: "続けて左側にいるグラエナにメロディを聞かせ、こちらも群れに合流させる。" },
            { type: "text", content: "坂を登り終えたら割れ目の内部にあるフラワーを点灯させ、背景を変化させる。" },
            { type: "text", content: "グラエナがオオタチを追いかけまわすイベントが終わったら、グラエナをネオワン号の進行ルート上に誘導し、ブレーキをかける。" },
            { type: "text", content: "ユキワラシの群れをこちらへ誘導し、そのうち1匹をできるだけ自身の近くにまで引き寄せてから、リンゴをぶつけて驚かせて撮影。" },
            { type: "text", content: "ウォーグルを写真に入れることも可能で、右側にあるオオタチが逃げ込んだ穴の前にリンゴを投げるとオオタチが出現し、それに伴いウォーグルも飛来する。（Ver. 1.2.0以降のみ）" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke2b.png`,
          info: {
            area: "雪原(昼) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "バイバニラ、ユキワラシ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5291",
              url: "https://www.youtube.com/watch?v=o6BgVE50AbY",
            },
          ],
          steps: [
            { type: "text", content: "分岐を2回選択。ユキワラシを出口の方へと誘導し、リンゴをぶつけたところを撮影する。" },
          ]
        },
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "顔と胴の間",
            friend: ["ユキワラシ"],
            others: "",
          },
          videos: [
            {
              name: "Quentin",
              score: "5182",
              url: "https://www.youtube.com/watch?v=EgxU19-ASQc",
            },
          ],
          steps: [
            { type: "text", content: "ユキワラシたちが集まっている場所の頭上にある鍾乳石にリンゴを投げ当て、鍾乳石を落下させる。すると洞窟の奥から別のユキワラシたちが飛び出してきて、2匹で喜ぶのでそこを撮影する。" },
            { type: "text", content: "他のポケモン点を増やす方法として、後ろのユキワラシにリンゴをぶつけたところを撮影したり、ジャンプする前の主役ユキワラシにリンゴを2～3個ぶつけて、ジャンプタイミングを一致させたりする。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "顔と顔の間",
            friend: ["ユキワラシ"],
            others: "",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5191",
              url: "https://www.youtube.com/watch?v=t4zt6hrqEBw",
            },
          ],
          steps: [
            { type: "text", content: "洞窟に入ったら一番前にいるユキワラシに何度かリンゴをぶつけて、他のユキワラシがその先へ通り抜けられるようにする。その際、時折ターボを使って、ユキワラシの近くをキープするようにする。" },
            { type: "text", content: "足止めしているユキワラシが所定の位置に立ったらリンゴをぶつけ、頭上の鍾乳石に向かってリンゴを投げ、鍾乳石を落とす。この時、鍾乳石の少し右側を狙うと当てやすい。" },
            { type: "text", content: "ズームして走っている方のユキワラシにもう一度リンゴをぶつけ、ズームアウトしてロックを解除した後、再ズームで左のユキワラシをロックする。" },
            { type: "text", content: "落ちてきた鍾乳石に驚いたユキワラシを撮影。" },
            { type: "text", content: "リンゴで足止めする位置と鍾乳石を落とすタイミングで、仲間ユキワラシの点数を調整している。" },
          ]
        }
      ],
    }
  };