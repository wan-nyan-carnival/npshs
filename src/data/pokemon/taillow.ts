const no = 18;

export default {
    id: "taillow",
    name: "スバメ",
    en: "Taillow",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1a.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "スバメ、スワンナ、コアルヒー、ビッパ(Lv2)",
          },
          videos: [
            {
              name: "",
              score: "",
              url: "",
            },
          ],
          steps: [
            { type: "text", content: "ビッパの巣方面の分岐を進み、スバメを出現させる。" },
            { type: "text", content: "橋を越えたら2匹のスバメの間にリンゴを投げる。右側のスバメに少し近づけて投げると、2匹ともリンゴに向かってくる。右側のスバメが先にリンゴに到達し、左側のスバメはその場で止まる。" },
            { type: "text", content: "翼を羽ばたかせるランダムモーションを待ち、2回目の羽ばたきで翼が完全に広がった瞬間を撮影する。" },
            { type: "text", content: "ビッパの巣の前にスワンナやコアルヒーを誘導してくることも可能。レベル2でも同様の撮影が可能で、時間を調整して泳いでいるビッパを収めることができるけど、他のポケモンのチャンスは少なくなる。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke1b.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "固定(500)",
            position: "頭",
            friend: ["スバメ"],
            others: "ビビヨン、キュワワー、サルノリ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5317",
              url: "https://www.youtube.com/watch?v=x8agpldabf8",
            },
            {
              name: "hotdogturtle",
              score: "5244",
              url: "https://www.youtube.com/watch?v=O3k2R79CJ5w",
            },
          ],
          steps: [
            { type: "text", content: "ビッパの巣への分岐を選択せず橋へと進み、後ろを向いた時に飛んでいる3匹のスバメすべてにリンゴをぶつけ、看板へと移動させる。" },
            { type: "text", content: "看板を通り過ぎる際、右側のスバメにリンゴを当て、モーションが終わる直前にメロディを使用する。するとそのスバメが他のスバメたちに続いて踊りだし、動きのタイミングをズラすことができる。" },
            { type: "text", content: "踊りが終わる前にターボで前進、右にネオワン号を寄せ、最初のフラワーを過ぎた岩の近くに位置取りする。スバメがこちらに向かって飛んでくるので、後ろを振り返ります。タイミングがズレているため、スバメ同士がより近い距離で飛んでくる。" },
            { type: "text", content: "真ん中のスバメにポインタを合わせ、ズームなしの状態で、翼を大きく広げて上に羽ばたいている瞬間を撮影。" },
            { type: "text", content: "フラワーを画面下部に、一番上のスバメを画面上端に収める必要がある。（一番上のスバメが切れてしまうと、他のポケモン点の多くを占めるシナジー部分が削れる）" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke1c.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "固定(500)",
            position: "胴と胴の間",
            friend: ["スバメ"],
            others: "",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5176",
              url: "https://www.youtube.com/watch?v=vvuwM4B-ZP0",
            },
          ],
          steps: [
            { type: "text", content: "ビッパの巣への分岐を選択せず橋へと進み、後ろを向いた時に飛んでいる3匹のスバメのうち最低2匹にリンゴをぶつけ、看板へと移動させる。" },
            { type: "text", content: "ネオワン号を左に寄せ、看板を通り過ぎる際に真ん中のスバメにリンゴを当てつつ、一番右のスバメを主役にする。リンゴを当てた瞬間に撮影することでポーズ点が高まり、他のポケモン点が増加。" },
          ]
        },
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(800)",
            position: "胴と胴の間",
            friend: ["スバメ"],
            others: "",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5340",
              url: "https://www.youtube.com/watch?v=SLJskfBktBs",
            },
          ],
          steps: [
            { type: "text", content: "ビッパの巣への分岐を選択せず橋へと進み、後ろを向いた時に飛んでいる3匹のスバメのうち最低2匹にリンゴをぶつけ、看板へと移動させる。" },
            { type: "text", content: "ネオワン号を左に寄せ、看板を通り過ぎる際に一番右のスバメにリンゴをぶつけて撮影。" },
            { type: "text", content: "リンゴを当てた直後はポーズが最大である800となるが、向きの評価が下がってしまうため715～720程度となるタイミング（当ててから少し経った頃）を狙うのが理想。" },
            { type: "text", content: "リンゴがスバメの体に重なって隠れてしまわないよう足元を狙って投げる。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3a.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(1000)",
            position: "胴",
            friend: ["ケムッソ"],
            others: "スバメ、ビッパ",
          },
          videos: [
            {
              name: "Herpingyoshi",
              score: "5137",
              url: "https://www.youtube.com/watch?v=WvKqSJOFr7E",
            },
          ],
          steps: [
            { type: "text", content: "モジャンボがいる場所の手前にいる橋あたりで、背後に3匹のスバメが出現するので、それぞれを撮影。するとケムッソとスバメが戦うイベントが発生する。" },
            { type: "text", content: "ターボを使って、3匹のスバメと同時にその場に到着するようにする。最初のスバメが着地するタイミングと草むらを通過するタイミングを合わせることで、ビッパを入れることも可能。" },
            { type: "text", content: "スバメは小さく羽ばたいた後、大きく羽ばたきケムッソに攻撃をする。この攻撃を終えて後退する際に、翼を上向きに広げるのでその瞬間を撮影する。これでポーズ900～905を狙える。" },
            { type: "text", content: "スバメが下降し始めたら、奥にいるケムッソにオーブを投げ、★4のギミックを開始させることで他のポケモン点が増加。★3から★4の判定に素早く切り替わってしまうため、★3のうちに素早く撮影する必要がある。" },
            { type: "text", content: "ポインタを置く位置は実際に見えている四角の左上付近。" },
            { type: "text", content: "風景点に関しては、画面の左端を木のラインに合わせる。262点は簡単に取れるが、木からわずかに隙間が見える程度に調整すると300点も可能。これ以上進むとビッパの巣が消える。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke3b.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(1000)",
            position: "胴",
            friend: ["スバメ"],
            others: "",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5082",
              url: "https://www.youtube.com/watch?v=Ul3VfYKws0w",
            },
          ],
          steps: [
            { type: "text", content: "ビッパの巣への分岐を選択せず橋へと進み、後ろを向いた時に飛んでいる3匹のスバメすべてにリンゴをぶつけ、看板へと移動させる。" },
            { type: "text", content: "ネオワン号を左に寄せ、看板を通り過ぎる際に頂点のスバメにリンゴを当ててメロディを使用。スバメが周囲を回ってるところを撮影。" },
            { type: "text", content: "頂点にいるスバメにリンゴをぶつけることでポーズ点を高め、他のポケモン点が増加。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke3c.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "固定(450)",
            position: "胴と胴の間",
            friend: ["スバメ"],
            others: "",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5028",
              url: "https://www.youtube.com/watch?v=N2FtYO9d4hw",
            },
          ],
          steps: [
            { type: "text", content: "ビッパの巣への分岐を選択せず橋へと進み、後ろを向いた時に飛んでいる3匹のスバメすべてにリンゴをぶつけ、看板へと移動させる。" },
            { type: "text", content: "ネオワン号を左に寄せ、看板を通り過ぎる際にメロディを使用。看板の上で踊っている瞬間を撮影。" },
          ]
        },
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(1000)",
            position: "頭",
            friend: ["ケムッソ"],
            others: "スバメ、ビッパ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5265",
              url: "https://www.youtube.com/watch?v=-6G8ae6sWCc",
            },
          ],
          steps: [
            { type: "text", content: "モジャンボがいる場所の手前にいる橋あたりで、背後に3匹のスバメが出現するので、それぞれを撮影。するとケムッソとスバメが戦うイベントが発生する。" },
            { type: "text", content: "ターボを使って、3匹のスバメと同時にその場に到着するようにする。最初のスバメが着地するタイミングと草むらを通過するタイミングを合わせることで、ビッパを入れることも可能。" },
            { type: "text", content: "ケムッソにオーブを当てるとケムッソが反撃し、その攻撃を受けているスバメを撮影する。攻撃を受けている序盤に撮影するとポーズ点が高くなる。" },
            { type: "text", content: "風景点に関しては、画面の左端を木のラインに合わせる。262点は簡単に取れるが、木からわずかに隙間が見える程度に調整すると300点も可能。これ以上進むとビッパの巣が消える。" },
          ]
        }
      ],
    }
  };