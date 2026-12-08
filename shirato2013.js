const shiratoIntro = {
    sc: `白户健一郎在2013年发表的论文《満洲電信電話株式会社の多言語放送政策》中，根据《満洲日日新聞》及《盛京時報》的广播节目栏整理了1940至1942年每年2月26日至3月4日的娱乐广播节目表。`,

    tc: `白戶健一郎在2013年發表的論文《満洲電信電話株式会社の多言語放送政策》中，根據《満洲日日新聞》及《盛京時報》的廣播節目欄整理了1940至1942年每年2月26日至3月4日的娛樂廣播節目表。`,

    jp: `白戸健一郎は2013年に發表した論文「満洲電信電話株式会社の多言語放送政策」において、『満洲日日新聞』及び『盛京時報』の放送番組欄に基づき、1940年から1942年までの各年2月26日から3月4日までの娯樂放送番組表を作成した。`,

    en: `In his 2013 article, “満洲電信電話株式会社の多言語放送政策,” Kenichiro Shirato compiled a schedule of entertainment radio programmes for February 26 to March 4 of each year from 1940 to 1942, based on the radio programme listings in 満洲日日新聞 and 盛京時報.`
};

const shiratoLabels = {
    sc: {
        original: "论文原文",
        first: "第一广播",
        second: "第二广播",
        pending: "资料整理中"
    },
    tc: {
        original: "論文原文",
        first: "第一放送",
        second: "第二放送",
        pending: "資料整理中"
    },
    jp: {
        original: "論文原文",
        first: "第一放送",
        second: "第二放送",
        pending: "資料整理中"
    },
    en: {
        original: "Original Article",
        first: "First Broadcasting Service",
        second: "Second Broadcasting Service",
        pending: "Materials forthcoming"
    }
};

const shiratoSongs = {

    // 1940年（昭和15年）

    "1940-02-26": {
        first: [
            "歌謡曲「肩を並べて」",
            "歌謡曲「浪漫ブルース」",
            "国民歌謡「春待草」"
        ],
        second: [
            "平谷調大鼓「蔡英征西」",
            "旧劇「趙匡胤打刀」",
            "単弦「水滸章家荘」"
        ]
    },

    "1940-02-27": {
        first: [],
        second: [
            "河南大鼓「包公案」",
            "歌曲「告別巴黎」",
            "歌曲「満園春色」",
            "歌曲：外4曲",
            "相声「大相之図」",
            "旧劇「御果園」"
        ]
    },

    "1940-02-28": {
        first: [
            "朝の音楽：マンドリン合奏",
            "長唄「吾妻八景」",
            "管弦楽：交響曲「田園」"
        ],
        second: [
            "清唱「坐宮」",
            "児童劇「海彦山彦」",
            "歌曲：山本有三、訳者：外交",
            "旧劇「洪羊洞」",
            "単弦「鳳儀亭」"
        ]
    },

    "1940-03-01": {
        first: [
            "朝の音楽：吹奏楽",
            "満洲国歌",
            "管弦楽",
            "新日本音楽「喜び」",
            "新日本音楽「小鳥の歌」",
            "新日本音楽「都の春」"
        ],
        second: [
            "歌曲「木蘭従軍」",
            "単弦「木奔亭」",
            "単弦「栄華庭」"
        ]
    },

    "1940-03-02": {
        first: [
            "管弦楽「美しきペルトの娘」",
            "混声合唱「奉祝国民紀元二六〇〇年」",
            "二重唱「出征兵士を送る歌」",
            "混声合唱「流浪の民」",
            "歌謡組曲「歌行脚・東海道の巻」"
        ],
        second: [
            "旧劇「下河東」",
            "相声「蝴蝶夢」",
            "鉄片大鼓「李三娘打水」"
        ]
    },

    "1940-03-03": {
        first: [
            "昼間演奏：浪花節「吉良の仁吉」",
            "管弦楽「組曲くるみ割り人形」"
        ],
        second: [
            "記載なし"
        ]
    },

    "1940-03-04": {
        first: [
            "合唱「マイオールドケンタッキーホーム」など",
            "箏曲「摘草」",
            "吟詠指導「皇紀二六〇〇年」"
        ],
        second: [
            "記載なし"
        ]
    },


    // 1941年（昭和16年）

    "1941-02-26": {
        first: [
            "軽音楽「南の誘惑」など",
            "歌謡曲「開拓花嫁の歌」など",
            "音楽鑑賞：ベートーベン「田園」",
            "演芸「われらのうた」",
            "歌謡曲「懐かしの歌声」など"
        ],
        second: [
            "河南大鼓「下南唐」（19）",
            "奉派大鼓",
            "古箏「蕉窓聴雨」",
            "鼓詞「鳥槍換炮」"
        ]
    },

    "1941-02-27": {
        first: [
            "朝の音楽：管弦楽「夜明け」",
            "音楽鑑賞：ベートーベン「田園」",
            "浪花節「愛児と共に征く」"
        ],
        second: [
            "清晨音楽：室内楽組曲「作品91」",
            "清唱「六月雪」",
            "旧劇「黄鶴楼」",
            "奚琴「下方汐」"
        ]
    },

    "1941-02-28": {
        first: [
            "朝の音楽「支那を表現した音楽」",
            "箏曲「楠公」",
            "講談社提供テレフンケンレコード「行進曲」",
            "長唄「お浦半七」など",
            "尺八独奏と合奏",
            "歌謡組曲「唄ふ大和一家」"
        ],
        second: [
            "竹板快書：劉公案（115）",
            "旧劇「宇宙鋒」",
            "京韻大鼓：逍遥津"
        ]
    },

    "1941-03-01": {
        first: [
            "朝の音楽「歌え興亜」",
            "新日本音楽「慶祝調」"
        ],
        second: [
            "奉祝雅楽"
        ]
    },

    "1941-03-02": {
        first: [
            "歌謡曲「歌の競演」",
            "音楽鑑賞：ベルリオーズ「幻想交響曲」"
        ],
        second: [
            "京韻大鼓",
            "旧劇「祭江」"
        ]
    },

    "1941-03-03": {
        first: [
            "朝の音楽：歌劇「ラ・ボエーム」など",
            "軽音楽：行進曲「銃後の戦士」",
            "音楽鑑賞：ベルリオーズ「幻想交響曲」",
            "国民歌謡「かもめ」など",
            "箏曲「雅楽」"
        ],
        second: [
            "手風琴独奏「送君」",
            "手風琴独奏「白蓮花」",
            "外国曲（伊藤）",
            "連珠快書「鉄鈴鏢」",
            "旧劇「朱痕記」"
        ]
    },

    "1941-03-04": {
        first: [
            "和洋合奏「白銀の声」"
        ],
        second: [
            "清晨音楽：広東音楽唱片",
            "旧劇「二進宮」"
        ]
    },


    // 1942年（昭和17年）

    "1942-02-26": {
        first: [],
        second: [
            "竹板快書「五龍傳」（33）"
        ]
    },

    "1942-02-27": {
        first: [
            "吹奏楽「軍歌集」",
            "浪曲「よみがえる魂」"
        ],
        second: [
            "西河調大鼓「鳳鳴傳」"
        ]
    },

    "1942-02-28": {
        first: [
            "音楽：交響曲「建国前夜」"
        ],
        second: []
    },

    "1942-03-01": {
        first: [
            "浪曲「楠美夫」",
            "清元と長唄"
        ],
        second: [
            "記載なし"
        ]
    },

    "1942-03-02": {
        first: [
            "雅楽"
        ],
        second: [
            "記載なし"
        ]
    },

    "1942-03-03": {
        first: [
            "組曲「東亜」（ハルピン交響楽団）",
            "詩吟「満洲建国の歌」"
        ],
        second: [
            "ハルピン交響楽団「祝典曲」",
            "交響曲「満洲賛歌」"
        ]
    },

    "1942-03-04": {
        first: [
            "管弦楽「野人」（渡辺浦人）"
        ],
        second: [
            "記載なし"
        ]
    }
};

function renderShirato(lang) {

    const labels = shiratoLabels[lang];

    let html = `
        <div class="document-intro">
            <p>${shiratoIntro[lang]}</p>

            <p>
                <a href="https://www.jstage.jst.go.jp/article/mscom/82/0/82_KJ00008521663/_pdf"
                   target="_blank"
                   rel="noopener noreferrer">
                    ${labels.original}
                </a>
                · p.103 · 表3
            </p>
        </div>

        <div class="archive-tree">
    `;

    for (let year = 1940; year <= 1942; year++) {

        html += `
            <details class="archive-year">
                <summary>${year}</summary>
        `;

        let date = new Date(year, 1, 26);
        const end = new Date(year, 2, 4);

        while (date <= end) {
            if (date.getMonth() === 1 && date.getDate() === 29) {
                date.setDate(date.getDate() + 1);
                continue;
            }

            const month = date.getMonth() + 1;
            const day = date.getDate();

            const key = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

            const entry = shiratoSongs[key] || {};

            const dateLabel = lang === "en"
                ? date.toLocaleDateString("en-GB", {
                    month: "long",
                    day: "numeric"
                })
                : `${month}月${day}日`;

            html += `
                <details class="archive-date">
                    <summary>${dateLabel}</summary>

                    <div class="broadcast-group">
                        <h4>${labels.first}</h4>
                        ${renderShiratoSongs(entry.first, labels)}

                        <h4>${labels.second}</h4>
                        ${renderShiratoSongs(entry.second, labels)}
                    </div>
                </details>
            `;

            date.setDate(date.getDate() + 1);
        }

        html += `</details>`;
    }

    html += `</div>`;

    return html;
}

function renderShiratoSongs(songs, labels) {

    if (!songs || songs.length === 0) {
        return `<p class="archive-pending">${labels.pending}</p>`;
    }

    return songs.map(song => `
        <p class="archive-song">${song}</p>
    `).join("");
}
