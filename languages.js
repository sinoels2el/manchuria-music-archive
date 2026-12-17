
const translations = {

    sc: {
        "site-title": "满洲声音资料",
        "notice": "公告",
        "editor": "编者的话",
        "editor-note": "编者寄语",
        "progress": "编纂进度",
        "guide": "使用指南",
        "sources": "资料来源",
        "all": "全部资料",
        "academic": "学术文献",
        "records": "唱片资料",
        "other": "其他资料",
        "pending": "资料整理中",
        "compiled-by":"编纂",
        "notice-001":"文献库建立",
        "notice-002":"文献资料增补",
        "browse": "检索分类",
        "sound-types": "声音类型",
        "composers": "作曲者",

    },

    tc: {
        "site-title": "滿洲聲音資料",
        "notice": "公告",
        "editor": "編者的話",
        "editor-note": "編者寄語",
        "progress": "編纂進度",
        "guide": "使用指南",
        "sources": "資料來源",
        "all": "全部資料",
        "academic": "學術文獻",
        "records": "唱片資料",
        "other": "其他資料",
        "pending": "資料整理中",
        "compiled-by": "編纂",
        "notice-001":"資料庫開設",
        "notice-002":"文獻資料增補",
        "browse": "檢索分類",
        "sound-types": "聲音類型",
        "composers": "作曲者",
    },

    jp: {
        "site-title": "滿洲音聲資料",
        "notice": "お知らせ",
        "editor": "編者より",
        "editor-note": "編者の言葉",
        "progress": "編纂進捗",
        "guide": "利用案内",
        "sources": "資料出典",
        "all": "全資料",
        "academic": "學術文獻",
        "records": "レコード資料",
        "other": "その他の資料",
        "pending": "資料整理中",
        "compiled-by":"編纂",
        "notice-001":"資料庫開設",
        "notice-002":"文獻資料追加",
        "browse": "檢索分類",
        "sound-types": "音聲分類",
        "composers": "作曲者",
    },

    en: {
        "site-title": "Manchuria Sound Archive",
        "notice": "Announcements",
        "editor": "From the Editor",
        "editor-note": "Editor's Note",
        "progress": "Research Progress",
        "guide": "User Guide",
        "sources": "Sources",
        "all": "All Materials",
        "academic": "Scholarly Literature",
        "records": "Recordings",
        "other": "Other Materials",
        "pending": "Materials forthcoming",
        "compiled-by":"Compiled by",
        "notice-001":"Archive launched",
        "notice-002":"New archival matercials added",
        "browse": "Browse by",
        "sound-types": "Sound Type",
        "composers": "Composer",
    }
}
const editorNotes = {

    sc: `
        <p>2026.12.07</p>

        <p>欢迎！</p>

        <p>目前仅收录少量见于报刊及学术文献中的歌曲，其余资料将陆续补充，敬请期待。</p>

        <p>试图提供简中、繁中、日语及英语四种语言版本，一部分翻译尚未覆盖。</p>
        
        <p>部分歌词采用战前字形和历史假名遣，但由于来源比较杂，可能不统一，后将细细核对。史料名称保留其原有字形。</p>

        <p>分类有点模糊，有些是灵机一动分出来的，等到后面样本增加会继续调整。歌词空格主要按七五调的音拍空格，不过大多有字余り和字足らず的情况，空格仅供参考。</p>

    `,
    
    tc: `
        <p>2026.12.07</p>
    
        <p>歡迎！</p>
    
        <p>目前僅收錄少量見於報刊及學術文獻中的歌曲，其餘資料將陸續補充，敬請期待。</p>
    
        <p>試圖提供簡中、繁中、日語及英語四種語言版本，一部分翻譯尚未涵蓋。</p>
    
        <p>部分歌詞採用戰前字形和歷史假名遣，但由於來源比較雜，可能不統一，後將細細核對。史料名稱保留其原有字形。</p>
    
        <p>分類有點模糊，有些是靈機一動分出來的，等到後面樣本增加會繼續調整。歌詞空格主要按七五調的音拍劃分，不過大多有字余り和字足らず的情況，空格僅供參考。</p>
   `,

   jp: `
      <p>2026.12.07</p>

      <p>ようこそ！</p>

      <p>現在は新聞・雑誌や学術文献に見られる楽曲を少数収録しているのみですが、その他の資料も順次追加していく予定です。どうぞお楽しみに。</p>

      <p>簡体字中国語、繁体字中国語、日本語、英語の四言語に対応するよう努めていますが、一部にはまだ翻訳が行き届いていない箇所があります。</p>

      <p>一部の歌詞には戦前の字体や歴史的仮名遣いを用いています。ただし、資料の出典がさまざまであるため、表記が統一されていない場合があります。今後、細かく照合していく予定です。史料名については原資料の字体を残しています。</p>

      <p>分類にはまだ曖昧なところがあり、思いつきで設けたものもあります。今後、収録資料が増えるにつれて調整していく予定です。歌詞中の空白は主に七五調の音数に従って入れていますが、字余りや字足らずも多いため、あくまで参考程度にご覧ください。</p>
   `,

  en: `
      <p>2026.12.07</p>

      <p>Welcome!</p>

      <p>At present, the archive contains only a small selection of songs found in newspapers, periodicals, and academic literature. Further materials will be added gradually. Stay tuned!</p>

      <p>The website aims to provide four language versions: Simplified Chinese, Traditional Chinese, Japanese, and English. Some sections have yet to be translated.</p>

      <p>Some lyrics retain prewar character forms and historical Japanese kana orthography. However, as the materials come from various sources, inconsistencies may remain. These will be carefully reviewed in the future. The titles of historical sources retain their original character forms.</p>

      <p>The classification system is still somewhat ambiguous, and some categories were created on a whim. Further adjustments will be made as the collection grows. Spacing in the lyrics is based primarily on the Japanese seven-five moraic pattern. However, lines with extra or missing morae are common, so the spacing is intended only as a reference.</p>
  `,
}
