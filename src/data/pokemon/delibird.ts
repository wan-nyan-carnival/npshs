const no = 167;

export default {
    id: "delibird",
    name: "デリバード",
    en: "Delibird",
    no,
    groups: ["雪原", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "雪原(夜) Lv2",
            pose: "固定(500)",
            position: "胴と胴の間",
            friend: ["ポッチャマ"],
            others: "ユキハミ、スイクン",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5210",
              url: "https://www.youtube.com/watch?v=N8vVdSgzrgg",
            },
          ],
          steps: [
            { type: "text", content: "分岐を2回選択し、右に寄せる。" },
            { type: "text", content: "クレベースの上に乗っているルージュラにオーブを当て、スイクン出現フラグを満たす。" },
            { type: "text", content: "デリバードにリンゴをぶつけて足止めし、スイクンにオーブを当てる。" },
            { type: "text", content: "再びデリバードにリンゴをぶつけて足止めしつつ、陸地に上がってきたスイクンをリンゴで誘導する。" },
            { type: "text", content: "デリバードにリンゴをぶつけてポッチャマを進ませ、ポッチャマにリンゴをぶつけてポーズ点を増やす。" },
            { type: "text", content: "サーチを使ってデリバードがこちらを向いたところを撮影。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "雪原(夜) Lv2",
            pose: "変動(800)",
            position: "首と頭の間",
            friend: ["ポッチャマ"],
            others: "ユキハミ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5374",
              url: "https://www.youtube.com/watch?v=TM-LPNWLCzI",
            },
          ],
          steps: [
            { type: "text", content: "分岐を2回選択し、右に寄せる。" },
            { type: "text", content: "クレベースの上に乗っているルージュラにオーブを当て、スイクン出現フラグを満たす。" },
            { type: "text", content: "スイクンにオーブを当てたら、右寄せしながらターボ。" },
            { type: "text", content: "スイクンが吠えたらデリバードが2回連続でジャンプする動作を取るので、3セット目のジャンプを撮影。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "雪原(夜) Lv2",
            pose: "変動(1000)",
            position: "首",
            friend: [""],
            others: "デリバード、オオタチ、ユキワラシ、ポッチャマ",
          },
          videos: [
            {
              name: "FlinchHacks",
              score: "",
              url: "https://www.youtube.com/watch?v=D27d4aeo5Oo",
            },
          ],
          steps: [
            { type: "text", content: "開始直後に左へ移動し、ブレーキがかかったら右側にいるグラエナにリンゴをぶつけてからメロディを使用する。これによりグラエナがデリバードを追いかけるのをやめる。" },
            { type: "text", content: "木の上で眠っているマニューラにリンゴをぶつける。これは別個体のデリバードフラグ。" },
            { type: "text", content: "リンゴを5個、一列に並ぶように投げてデリバードを誘導。最後の1個はグラエナのすぐ近くに配置する。" },
            { type: "text", content: "左側の雪に向かってリンゴを投げる。中に隠れていたユキワラシ2匹とポッチャマが飛び出す。" },
            { type: "text", content: "木の前に追加でリンゴを投げてデリバードを誘導。フラワーの左側にある穴にリンゴを投げ込むとデリバードが出現。" },
            { type: "text", content: "最後にフラワーの右側にある穴にリンゴを投げ込むとオオタチが出現、デリバードを撮影する。" },
            { type: "text", content: "基本的にリンゴは素早く投げていくが、デリバードを誘導するためのリンゴを投げる際には1秒程度待ち、オオタチを出現させるための最後のリンゴもデリバードが位置につくまで少し待つ必要がある。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "雪原(夜) Lv2",
            pose: "固定(950)",
            position: "首",
            friend: [""],
            others: "ルージュラ、バイバニラ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5279",
              url: "https://www.youtube.com/watch?v=2bs9NQgv3kE",
            },
          ],
          steps: [
            { type: "text", content: "洞窟内の穴の前にリンゴを置くと、デリバードをおびき出すことができる。穴の前からフラワー近くへと横切るように誘導。" },
            { type: "text", content: "フラワーにオーブを当てた後、孤立しているルージュラにもオーブを当てる。するとルージュラが下に降りてバイバニラに合流する。" },
            { type: "text", content: "追加でデリバードにリンゴを与え、2個目を収納したところでメロディを使用すると、デリバードがリンゴを差し出すポーズを取る。フラワーを点灯させて他のポケモン点を向上させてから、回り込むようにしてデリバードを撮影。" },
          ]
        }
      ],
    }
  };