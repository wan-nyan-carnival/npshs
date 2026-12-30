const no = 163;

export default {
    id: "skarmory",
    name: "エアームド",
    en: "Skarmory",
    no,
    groups: ["雪原", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "なし",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "4994",
              url: "https://www.youtube.com/watch?v=8Io3IBuKXPc",
            },
          ],
          steps: [
            { type: "text", content: "羽の手入れをするランダムモーションを撮影する。クチバシを羽に向け始めた瞬間が狙い目。向きはエアームドの顔が基準であり、正面でも横でも可能。" },
            { type: "text", content: "写真にフラワーを入れることで風景点を得られる。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "ユキメノコ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5182",
              url: "https://www.youtube.com/watch?v=-sO3GYyZV0Y",
            },
          ],
          steps: [
            { type: "text", content: "リンゴをぶつけ、羽を広げたところを撮影する。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "なし",
          },
          videos: [
            {
              name: "かける",
              score: "5036",
              url: "https://www.youtube.com/watch?v=8zYScWBqY3k",
            },
            {
              name: "quo",
              score: "5035",
              url: "https://www.youtube.com/watch?v=oJX0pGnf3hc",
            },
          ],
          steps: [
            { type: "text", content: "最初の分岐を選択し、次の分岐を無視。洞窟に入ったあたりで左ボタンを押して視点変更。" },
            { type: "text", content: "中央に柱がきたタイミングでズーム＋ターボ解除。カメラを右に移動し、エアームドに合わせる。" },
            { type: "text", content: "エアームドがこちらを向いた瞬間にオーブを当てる。" },
            { type: "text", content: "エアームドの頭が柱に重なる直前にズームを解除し、ポーズバッファで3回ズームアウトしてから撮影。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "マンムー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5020",
              url: "https://www.youtube.com/watch?v=hK3TZgOrdtg",
            },
          ],
          steps: [
            { type: "text", content: "右ボタンで視点変更してからターボ、坂を登った先の割れ目付近まできたらターボを解除してズーム。" },
            { type: "text", content: "マンムーにリンゴを4回当てて足止めを行う。" },
            { type: "text", content: "バレルロールを行っているエアームドを撮影する。" },
            { type: "text", content: "マンムーはリンゴをぶつけられた時の輪のエフェクトが消えて少し経ったあたりがポーズ550で、通常時よりわずかに高くなる。" },
          ]
        }
      ],
    }
  };