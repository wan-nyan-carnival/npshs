const no = 41;

export default {
    id: "aipom",
    name: "エイパム",
    en: "Aipom",
    no,
    groups: ["ジャングル", "リバー", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1a.png`,
          info: {
            area: "ジャングル(昼) Lv3",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "なし",
          },
          videos: [
            {
              name: "Quentin",
              score: "5194",
              url: "https://www.youtube.com/watch?v=lF0CvX710ag",
            },
          ],
          steps: [
            { type: "text", content: "誰か書いて。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke1b.png`,
          info: {
            area: "リバー(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "エイパム",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5184",
              url: "https://www.youtube.com/watch?v=i2uvU_x23E8",
            },
          ],
          steps: [
            { type: "text", content: "誰か書いて。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "リバー(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: ["エイパム"],
            others: "コイキング",
          },
          videos: [
            {
              name: "jbhmax",
              score: "5852",
              url: "https://www.twitch.tv/videos/2800634394",
            },
            {
              name: "Quentin",
              score: "5804",
              url: "https://www.youtube.com/watch?v=1YmtY6dst8s",
            },
          ],
          steps: [
            { type: "text", content: "誰か書いて。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "リバー(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: ["エイパム"],
            others: "コイキング",
          },
          videos: [
            {
              name: "Quentin",
              score: "5860",
              url: "https://www.youtube.com/watch?v=DwcLjwZtL8g",
            },
          ],
          steps: [
            { type: "text", content: "誰か書いて。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "リバー(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: ["エイパム"],
            others: "コイキング",
          },
          videos: [
            {
              name: "Quentin",
              score: "5904",
              url: "https://www.youtube.com/watch?v=ZgajRFNo6Bc",
            },
          ],
          steps: [
            { type: "text", content: "誰か書いて。" },
          ]
        }
      ],
    }
  };