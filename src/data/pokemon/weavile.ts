const no = 159;

export default {
    id: "weavile",
    name: "マニューラ",
    en: "Weavile",
    no,
    groups: ["雪原", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "ウリムー",
          },
          videos: [
            {
              name: "Quentin",
              score: "5320",
              url: "https://www.youtube.com/watch?v=rDHyZT0voec",
            },
          ],
          steps: [
            { type: "text", content: "マニューラをフラワーの近くまで誘導し、ランダムモーションである挑発ポーズを取っているところを撮影する。" },
            { type: "text", content: "ウリムーにオーブを当てるとキノコが出現、フラワーとキノコを同時に写せば風景点が大きく増加。" },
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
            others: "ウリムー、オオタチ",
          },
          videos: [
            {
              name: "Quentin",
              score: "5163",
              url: "https://www.youtube.com/watch?v=h6IzHPgaetk",
            },
          ],
          steps: [
            { type: "text", content: "マニューラをフラワーの近くまで誘導し、リンゴを食べた後の喜んでいるところを撮影する。" },
            { type: "text", content: "ウリムーにオーブを当てるとキノコが出現、フラワーとキノコを同時に写せば風景点が大きく増加。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3a.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "頭",
            friend: ["マニューラ"],
            others: "マンムー",
          },
          videos: [
            {
              name: "Quentin",
              score: "5215",
              url: "https://www.youtube.com/watch?v=cGC8QST4Izc",
            },
          ],
          steps: [
            { type: "text", content: "コース開始直後、マニューラを倒木付近まで誘導。ある程度まで近づくとマニューラは先へ移動する。" },
            { type: "text", content: "次に引っかき傷のある木の方へマニューラを誘導する。木に辿り着いたら、その引っかき傷にオーブを当てる。するとマニューラは奥へと走っていく。" },
            { type: "text", content: "坂を登った後、左側のウリムーにリンゴをぶつけると、マンムーの元へ走り出す。この時2匹のマニューラがウリムーを追いかけ、マンムーと対峙する。この時のマニューラが挑発しているところを撮影。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke3b.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "固定(950)",
            position: "頭",
            friend: [""],
            others: "オオタチ",
          },
          videos: [
            {
              name: "Quentin",
              score: "5202",
              url: "https://www.youtube.com/watch?v=4PB4g0gax34",
            },
          ],
          steps: [
            { type: "text", content: "コース開始直後、マニューラを倒木付近まで誘導。ある程度まで近づくとマニューラは先へ移動する。" },
            { type: "text", content: "次に引っかき傷のある木の方へマニューラを誘導する。木に辿り着いたら、その引っかき傷にオーブを当てる。するとマニューラは引っかき傷を調べ出すので、そこを撮影する。" },
            { type: "text", content: "マニューラを正面から撮影するような構図にし、後ろにフラワーも入れる。オオタチを誘導することで他のポケモン点を獲得。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "雪原(昼) Lv3",
            pose: "変動(1000)",
            position: "頭と頭の間",
            friend: ["マニューラ"],
            others: "マンムー",
          },
          videos: [
            {
              name: "MahoMiau",
              score: "",
              url: "https://www.youtube.com/watch?v=E1CxK0wBHtY",
            },
          ],
          steps: [
            { type: "text", content: "コース開始直後、マニューラを倒木付近まで誘導。ある程度まで近づくとマニューラは先へ移動する。" },
            { type: "text", content: "次に引っかき傷のある木の方へマニューラを誘導する。木に辿り着いたら、その引っかき傷にオーブを当てる。するとマニューラは奥へと走っていく。" },
            { type: "text", content: "坂を登った後、左側のウリムーにリンゴをぶつけると、マンムーの元へ走り出す。この時2匹のマニューラがウリムーを追いかけ、マンムーと対峙する。この時マニューラにオーブを当てると、マンムーを攻撃するのでそこを撮影する。" },
            { type: "text", content: "手前のマニューラが挑発後、構えを取って上下に揺れる。3回目の揺れで一番下まで下がったタイミングにオーブを投げることで、奥のマニューラが挑発を行っているところに合わせることができ、他のポケモン点を稼げる。" },
            { type: "text", content: "攻撃中のマニューラの爪が真右を向いているタイミングがベスト。前後のフレームでも可能だが、ポーズと向きのバランスが最も良いのがここ。" },
          ]
        }
      ],
    }
  };