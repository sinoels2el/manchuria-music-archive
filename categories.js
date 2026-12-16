const soundCategories = [

    {
        id: "songs",
        name: ["歌曲・歌谣", "歌曲・歌謠", "歌曲・歌謠", "Songs & Vocal Music"],
        children: [
            ["popular", "流行歌曲", "流行歌曲", "流行歌", "Popular Songs"],
            ["national", "国民歌谣", "國民歌謠", "国民歌謡", "National Songs"],
            ["military", "军歌", "軍歌", "軍歌", "Military Songs"],
            ["pioneer", "开拓歌", "開拓歌", "開拓歌", "Settlement & Land Development Songs"],
            ["folk", "民谣", "民謠", "民謠", "Folk Songs"],
            ["choral", "合唱・重唱", "合唱・重唱", "合唱・重唱", "Choral & Ensemble Singing"],
            ["song-suite", "歌谣组曲", "歌謠組曲", "歌謠組曲", "Song Suites"]
        ]
    },

    {
        id: "instrumental",
        name: ["器乐・西洋音乐", "器樂・西洋音樂", "器樂・西洋音樂", "Instrumental & Western Music"],
        children: [
            ["orchestral", "交响乐・管弦乐", "交響樂・管弦樂", "交響樂・管弦樂", "Symphonic & Orchestral Music"],
            ["chamber", "室内乐", "室內樂", "室內樂", "Chamber Music"],
            ["light", "轻音乐", "輕音樂", "輕音樂", "Light Music"],
            ["wind", "吹奏乐", "吹奏樂", "吹奏樂", "Wind Band Music"],
            ["instrumental-performance", "器乐独奏・合奏", "器樂獨奏・合奏", "器樂獨奏・合奏", "Instrumental Performances"],
            ["opera", "西洋歌剧", "西洋歌劇", "西洋歌劇", "Western Opera"]
        ]
    },

    {
        id: "traditional",
        name: ["传统音乐", "傳統音樂", "傳統音樂", "Traditional Music"],
        children: [
            ["gagaku", "雅乐", "雅樂", "雅樂", "Gagaku"],
            ["zither", "筝曲・古筝", "箏曲・古箏", "箏曲・古箏", "Koto & Guzheng"],
            ["shamisen", "三味线音乐", "三味線音樂", "三味線音樂", "Shamisen Music"],
            ["biwa", "琵琶", "琵琶", "琵琶", "Biwa & Pipa"],
            ["shakuhachi", "尺八", "尺八", "尺八", "Shakuhachi"],
            ["new-japanese", "新日本音乐", "新日本音樂", "新日本音樂", "New Japanese Music"],
            ["regional-chinese", "中国地方音乐", "中國地方音樂", "中國地方音樂", "Regional Chinese Music"]
        ]
    },

    {
        id: "performing-arts",
        name: ["戏曲・曲艺", "戲曲・曲藝", "戲曲・曲藝", "Traditional Theatre & Performing Arts"],
        children: [
            ["chinese-opera", "中国戏曲", "中國戲曲", "中國戲曲", "Chinese Opera"],
            ["dagu", "大鼓", "大鼓", "大鼓", "Dagu"],
            ["danxian", "单弦", "單弦", "單弦", "Danxian"],
            ["pingshu", "评书・评词", "評書・評詞", "評書・評詞", "Chinese Storytelling"],
            ["kuaishu", "快书", "快書", "快書", "Kuaishu"],
            ["xiangsheng", "相声", "相聲", "相聲", "Xiangsheng"],
            ["rokyoku", "浪曲・浪花节", "浪曲・浪花節", "浪曲・浪花節", "Rokyoku"],
            ["rakugo", "落语", "落語", "落語", "Rakugo"],
            ["kodan", "讲谈", "講談", "講談", "Kodan"],
            ["comedy", "漫才・漫谈", "漫才・漫談", "漫才・漫談", "Manzai & Comic Monologues"]
        ]
    },

    {
        id: "drama",
        name: ["戏剧・广播剧", "戲劇・廣播劇", "演劇・放送劇", "Drama & Radio Drama"],
        children: [
            ["radio-drama", "广播剧", "廣播劇", "放送劇", "Radio Drama"],
            ["spoken-drama", "话剧", "話劇", "話劇", "Spoken Drama"],
            ["children-drama", "儿童剧", "兒童劇", "兒童劇", "Children's Drama"]
        ]
    },

    {
        id: "literature",
        name: ["文学・朗诵", "文學・朗誦", "文學・朗誦", "Literature & Recitation"],
        children: [
            ["radio-novel", "广播小说", "廣播小說", "ラヂオ小説", "Radio Fiction"],
            ["story", "故事・物语", "故事・物語", "物語", "Narrative & Storytelling"],
            ["shigin", "诗吟", "詩吟", "詩吟", "Shigin"],
            ["poetry", "诗歌朗诵", "詩歌朗誦", "詩歌朗誦", "Poetry Recitation"]
        ]
    },

    {
        id: "general",
        name: ["综合广播节目", "綜合廣播節目", "綜合放送番組", "General Radio Programmes"],
        children: [
            ["appreciation", "音乐鉴赏", "音樂鑑賞", "音樂鑑賞", "Music Appreciation"],
            ["music-report", "音乐报道", "音樂報導", "音樂報道", "Music Reports"],
            ["radio-scenes", "广播风景", "廣播風景", "ラヂオ風景", "Radio Scenes"],
            ["entertainment", "演艺节目", "演藝節目", "演藝番組", "Entertainment"],
            ["children", "儿童节目", "兒童節目", "兒童番組", "Children's Programmes"],
            ["miscellaneous", "其他节目", "其他節目", "其他番組", "Other Programmes"]
        ]
    }

];

const categoryLanguageIndex = {
    sc: 0,
    tc: 1,
    jp: 2,
    en: 3
};

function renderCategoryMenu(lang) {

    const index = categoryLanguageIndex[lang] ?? 1;

    const container = document.getElementById("category-menu");

    if (!container) return;

    const opened = Array.from(
        container.querySelectorAll(".submenu.open")
    ).map(item => item.dataset.group);

    container.innerHTML = soundCategories.map(category => `

        <button onclick="toggleMenu(this)">
            <span>${category.name[index]}</span>
            <span class="arrow">${opened.includes(category.id) ? "▾" : "▸"}</span>
        </button>

        <div class="submenu ${opened.includes(category.id) ? "open" : ""}"
             data-group="${category.id}">

            ${category.children.map(child => `
                <button
                    data-category="${child[0]}"
                    onclick="showCategory(this)">
                    ${child[index + 1]}
                </button>
            `).join("")}

        </div>

    `).join("");
}

let activeSoundCategory = null;

function showCategory(button) {

    activeSearchQuery=null;
    document.getElementById("archive-search-input").value="";

    activeSoundCategory = button.dataset.category;

    document.querySelectorAll(".sidebar button").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    document.getElementById("source-title").textContent =
        button.textContent.trim();

    document.getElementById("source-content").innerHTML =
        renderCategoryContents(activeSoundCategory, currentLanguage);
}
const categoryImages={ };

function renderCategoryContents(categoryId, lang) {

    if (typeof soundRecords === "undefined") {
        return "";
    }

    const records = soundRecords.filter(record =>
        record.categories.includes(categoryId)
    );

    const image = categoryImages[categoryId];

    const imageHTML = image ? `
        <div class="category-photo">
            <img src="${image}" alt="">
        </div>
`      : "";

    return imageHTML + records.map(record => `
    
        <div class="category-record">

           <button
               type="button"
               class="record-title ${hasRecordDetails(record) ? 'record-complete' : 'record-incomplete'}"
               onclick="showRecordDetail(${soundRecords.indexOf(record)})">

               <span>${record.title}</span>
               <span class="record-arrow">›</span>

            </button>

            <p class="record-meta">
                ${record.date} ·
                ${record.channel === 1 ? "第一放送" : "第二放送"} ·
                ${record.type}
            </p>

            <p class="record-source">
                ${record.source}
            </p>

        </div>

    `).join("");
}
function showRecordDetail(recordIndex) {

    const record = soundRecords[recordIndex];

    if (!record) return;

    document.getElementById("source-title").textContent =
        record.title;

    document.getElementById("source-content").innerHTML = `

        <button
            onclick="backToCategory()"
            style="background:#f5f5f5; border:1px solid #ddd; padding:8px 16px; cursor:pointer; font:inherit;">
            ← ${activeSearchQuery?"返回檢索結果":"返回目錄"}
        </button>

        <div class="record-detail">

            <p>${record.date || ""}</p>

            <p>${record.channel === 1 ? "第一放送" : "第二放送"}</p>

            <p>${record.type || ""}</p>

            <hr>

            <h3>音源資料</h3>
            
            ${renderAudioPlayers(record)}
            
            ${record.youtube ? `
                <iframe
                    src="${record.youtube}"
                    width="100%"
                    height="315"
                    style="max-width:650px; border:1px solid #ccc;"
                    title="音源資料"
                    loading="lazy"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowfullscreen>
                </iframe>
`            : ""}


            ${record.link
                ? `<p><a href="${record.link}"
                    target="_blank"
                    rel="noopener noreferrer">
                    外部音源連結
                    </a></p>`
                : ""
            }

            <h3>歌詞</h3>
            
            ${renderLyrics(record)}

            <h3>相關圖像</h3>
            
            ${record.images?.length
                ? `
                    <div style="
                         display:grid;
                         grid-template-columns:repeat(2,minmax(0,1fr));
                         gap:20px;
                         max-width:700px;
                         align-items:start;
                         margin:16px 0;
                    ">
            ${record.images.map(image => `
                <div>
                    <a href="${image.file}" target="_blank"
                       rel="noopener noreferrer">
                        <img src="${image.file}"
                             alt="${image.caption || ""}"
                             style="width:100%; height:auto; display:block;">
                    </a>
                    <p style="font-size:14px; color:#666;">
                        ${image.caption || ""}
                    </p>
                    <p style="font-size:12px; color:#888;">
                        ${image.source || ""}
                    </p>
                </div>
            `).join("")}
        </div>
    `
    : "<p>Under construction.</p>"
}
            
            <h3>史料來源</h3>
            <p>${record.source || "Under construction."}</p>

        </div>
    `;
}

function backToCategory() {

    if (activeSearchQuery){
        searchArchive(activeSearchQuery);
        return;
    }

    const button = Array.from(
        document.querySelectorAll("[data-category]")
    ).find(
        item => item.dataset.category === activeSoundCategory
    );

    if (button) {
        showCategory(button);
    }
}

function hasRecordDetails(record) {
    return Boolean(
        (Array.isArray(record.lyrics)
            ? record.lyrics.some(item =>
                typeof item?.text === "string" &&
                item.text.trim())
            : Boolean(record.lyrics?.trim())) ||

        (Array.isArray(record.audio)
            ? record.audio.some(track =>
                track?.file ||
                track?.embed ||
                track?.youtube)
            : Boolean(record.audio?.trim())) ||

        record.youtube?.trim() ||
        record.link?.trim() ||
        record.analysis?.trim() ||
        record.images?.length
    );
}

let activeSearchQuery=null;

function searchArchive(keyword) {

    const query = keyword.trim().toLowerCase();
    
    activeSearchQuery=query||null;

    if (!query) {
        const button = document.querySelector(
            '[data-source="全部資料"]'
        );

        if (button) showSource(button);
        return;
    }

    const results = soundRecords.filter(record => {

        const searchableText = [
            record.title,
            record.lyrics,
            record.composer,
            record.lyricist,
            record.singer,
            record.performer
        ].join(" ").toLowerCase();

        return searchableText.includes(query);

    });

    document.querySelectorAll(".sidebar button").forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById("source-title").textContent =
        "検索結果";

    document.getElementById("source-content").innerHTML = `

        <p>共 ${results.length} 條資料</p>

        ${results.map(record => `

            <div class="category-record">

                <button
                    type="button"
                    class="record-title ${hasRecordDetails(record) ? 'record-complete' : 'record-incomplete'}"
                    onclick="showRecordDetail(${soundRecords.indexOf(record)})">

                    <span>${record.title}</span>
                    <span class="record-arrow">›</span>

                </button>

                <p class="record-meta">
                    ${record.date} ·
                    ${record.channel === 1 ? "第一放送" : "第二放送"} ·
                    ${record.type}
                </p>

            </div>

        `).join("")}

        ${results.length === 0 ? "<p>未找到相關資料。</p>" : ""}

    `;

}

// Custom Audio Player


// Custom Audio Player

function audioEscape(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]
    );
}

function renderAudioPlayers(record) {
    const recordings = Array.isArray(record.audio)
        ? record.audio
        : record.audio
            ? [{ file: record.audio }]
            : [];

    const tracks = recordings.filter(track =>
        track && (track.file || track.embed || track.youtube)
    );

    if (!tracks.length) {
    if (record.youtube) return "";
        return `<p style="background:#f2f2f2;color:#999;padding:16px;">音源未收錄</p>`;
    }

    return tracks.map(track => (track.embed || track.youtube) ? `
        <div class="archive-player">

            <p class="player-title">
                ${audioEscape(track.title || record.title)}
            </p>

            <p class="player-meta">
                ${audioEscape(
                    [track.language, track.singer, track.year]
                    .filter(Boolean).join(" · ")
                )}
            </p>

            <iframe
                src="${audioEscape(track.embed || track.youtube)}"
                title="${audioEscape(track.title || record.title)}"
                style="width:100%;aspect-ratio:16/9;border:none;"
                loading="lazy"
                allowfullscreen>
            </iframe>

            <p class="player-source">
                ${audioEscape(track.source || "")}
            </p>

        </div>
     ` : `
        <div class="archive-player">

            <audio preload="metadata"
                src="${audioEscape(track.file)}"
                ontimeupdate="updateArchivePlayer(this)"
                onloadedmetadata="updateArchivePlayer(this)"
                onplay="syncArchivePlayer(this)"
                onpause="syncArchivePlayer(this)"
                onended="syncArchivePlayer(this)"
                onerror="archiveAudioError(this)">
            </audio>

            <div class="player-top">
                <button type="button"
                    class="player-play"
                    aria-label="播放"
                    onclick="toggleArchivePlayer(this)">
                    ▶
                </button>

                <div class="player-info">
                    <p class="player-title">
                        ${audioEscape(track.title||record.title)}
                    </p>
                    <p class="player-meta">
                        ${audioEscape(
                            [track.language,track.singer, track.year]
                            .filter(Boolean).join(" · ")
                        )}
                    </p>
                </div>

                <input type="range"
                    class="player-volume"
                    aria-label="音量"
                    min="0" max="1"
                    step="0.05" value="1"
                    oninput="volumeArchivePlayer(this)">
            </div>

            <input type="range"
                class="player-progress"
                aria-label="播放進度"
                min="0" max="1000" value="0"
                oninput="seekArchivePlayer(this)">

            <div class="player-time">
                <span class="player-current">00:00</span>
                <span class="player-duration">--:--</span>
            </div>

            <p class="player-source">
                ${audioEscape(track.source || "")}
            </p>

            <p class="player-error"
                role="status"
                style="font-size:12px;color:#999;">
            </p>
        </div>
    `).join("");
}

function toggleArchivePlayer(button) {
    const player = button.closest(".archive-player");
    const audio = player.querySelector("audio");

    if (audio.paused) {
        document.querySelectorAll(".archive-player audio")
            .forEach(other => {
                if (other !== audio) other.pause();
            });

        audio.play().catch(() => {
            archiveAudioError(audio);
        });
    } else {
        audio.pause();
    }
}

function syncArchivePlayer(audio) {
    const player = audio.closest(".archive-player");
    const button = player.querySelector(".player-play");

    button.textContent = audio.paused ? "▶" : "Ⅱ";
    button.setAttribute(
        "aria-label",
        audio.paused ? "播放" : "暫停"
    );

    if (!audio.paused) {
        player.querySelector(".player-error").textContent = "";
    }
}

function formatArchiveTime(seconds) {
    if (!Number.isFinite(seconds)) return "--:--";

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return String(minutes).padStart(2, "0")
        + ":"
        + String(secs).padStart(2, "0");
}

function updateArchivePlayer(audio) {
    const player = audio.closest(".archive-player");

    player.querySelector(".player-current").textContent =
        formatArchiveTime(audio.currentTime);

    player.querySelector(".player-duration").textContent =
        formatArchiveTime(audio.duration);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        player.querySelector(".player-progress").value =
            audio.currentTime / audio.duration * 1000;
    }
}

function seekArchivePlayer(input) {
    const audio = input.closest(".archive-player")
        .querySelector("audio");

    if (Number.isFinite(audio.duration)) {
        audio.currentTime =
            Number(input.value) / 1000 * audio.duration;
    }
}

function volumeArchivePlayer(input) {
    const audio = input.closest(".archive-player")
        .querySelector("audio");

    audio.volume = Number(input.value);
}

function archiveAudioError(audio) {
    const player = audio.closest(".archive-player");

    player.querySelector(".player-error").textContent =
        "音源無法播放，請確認檔案或連結。";
}

function getLyricVersions(record) {
    if (Array.isArray(record.lyrics)) {
        return record.lyrics.filter(item =>
            typeof item?.text === "string" &&
            item.text.trim()
        );
    }

    if (typeof record.lyrics === "string"
        && record.lyrics.trim()) {
        return [{ text: record.lyrics }];
    }

    return [];
}

function renderLyrics(record) {
    const versions = getLyricVersions(record);

    if (!versions.length) {
        return "<p>Under construction.</p>";
    }

    return `
        <div class="lyrics-versions">

            ${versions.length > 1 ? `
                <div style="margin-bottom:20px;">
                    ${versions.map((item, i) => `
                        <button
                            type="button"
                            onclick="switchLyrics(this, ${i})"
                            style="font:inherit;
                            padding:8px 16px;
                            background:${i === 0 ? "#e8e8e8" : "#fff"};
                            border:1px solid #ccc;
                            cursor:pointer;">
                            ${audioEscape(item.language || item.title || (i + 1))}
                        </button>
                    `).join("")}
                </div>
            ` : ""}

            ${versions.map((item, i) => `
                <div class="lyrics-version"
                    style="display:${i === 0 ? "block" : "none"};">

                    ${item.title ? `
                        <p>${audioEscape(item.title)}</p>
                    ` : ""}

                    ${item.lyricist ? `
                        <p>${audioEscape(item.lyricist)}</p>
                    ` : ""}

                    <div class="record-lyrics"
                        style="white-space:pre-wrap;
                        line-height:2;
                        text-align:left;">${audioEscape(
                            item.text.split("\n")
                            .map(line => line.trim())
                            .join("\n").trim()
                        )}</div>

                    ${item.source ? `
                        <p style="font-size:13px;color:#888;">
                            ${audioEscape(item.source)}
                        </p>
                    ` : ""}

                </div>
            `).join("")}

        </div>
    `;
}

function switchLyrics(button, index) {
    const container = button.closest(".lyrics-versions");

    container.querySelectorAll(".lyrics-version")
        .forEach((item, i) => {
            item.style.display =
                i === index ? "block" : "none";
        });

    container.querySelectorAll("button")
        .forEach(item => {
            item.style.background =
                item === button ? "#e8e8e8" : "#fff";
        });
}
