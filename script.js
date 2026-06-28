// ============================================================
// 完整 JavaScript - 張浚謙 Isak Cheong 個人履歷網站
// ============================================================

let currentLang = "zh";

// ============================================================
// 1. 語言切換
// ============================================================
const translations = {
  zh: {
    name: "張浚謙 Isak",
    title: "F5B 3",
    school: "聖若瑟教區中學第五校（2025-2027）<br>粤華中學（2020-2025）",
    emailLabel: "isakcheong@gmail.com",
    phoneLabel: "+853 66607526",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    aboutTitle: "📖 關於我",
    aboutText:
      "我大學打算專修數據科學以及經濟科等一些和數據有關的科目。因為我自從F4（還在粵華中學），參加了一個MYS的比賽，發現自己很喜歡對着一些數字作分析。於是便在轉校之前的一個暑假，去到康橋教育中心詢問一下有哪些科目適合做和足球以及數據相關的IAL科目。所以我便揀選了Math, Further Math，以及Economics作為我的IAL。",
    aboutText2:
      "而我在F5時完成了一個EPQ課程，這是我做了一些數據分析來探討最近10年足球球員轉會費的差異，我認為我最大的優點是可以將我的興趣結合在學習方面，讓我可以更加喜歡學習和自己的興趣。",
    academicTitle: "📚 學術成就",
    ialTitle: "🎯 Edexcel IAL 目標",
    ialList: [
      "<strong>數學：</strong> A*",
      "<strong>進階數學：</strong> A",
      "<strong>經濟學：</strong> A"
    ],
    epqTitle: "📝 EPQ 研究項目",
    epqText:
      "已完成 EPQ（延伸項目學位課程）單元二的調查研究計畫，探討最近10年足球球員轉會費的差異，運用數據分析技巧進行深入研究。",
    epqTarget: "🎯 目標：A",
    ieltsTitle: "🌏 IELTS 目標",
    ieltsText: "目標 7.0 分",
    ieltsSub: "希望透過流利且精準的語言能力，與世界頂尖的學術理論對話。",
    ecaTitle: "⚽ 課外活動與服務",
    eca1Title: "義工服務",
    eca1Text:
      "從小學到中學積極投身校內外義工服務，加入環境優化小組，培養社會與環境責任感。",
    eca5Title: "Katso 領袖計劃",
    eca5Text:
      "作為領袖策劃活動，包含慈善工作及義工服務課程，培養領導力與活動策劃能力。",
    eca2Title: "風紀隊",
    eca2Text:
      "擔任風紀隊成員，學會公正無私、嚴守紀律，在規則與同儕需求之間取得平衡。",
    eca3Title: "學生會",
    eca3Text: "擔任學生會幹部，具備領導力與跨部門溝通技巧，組織校園活動。",
    eca4Title: "足球校隊",
    eca4Text: "足球校隊成員，深刻體會國際校隊的團隊精神，增強抗壓能力。",
    certTitle: "📜 證書與獎項",
    certSub: "以下係我中學階段獲得嘅證書及獎項（共20項）：",
    portfolioTitle: "🚀 個人作品",
    portfolioSub: "展示我嘅程式設計、多媒體製作及競賽成果：",
    project1Title: "EPQ 研究項目：足球轉會費數據分析",
    project1Desc:
      "使用 Python 及 Excel 分析近10年足球球員轉會費數據，探討市場趨勢及經濟因素。",
    project2Title: "MYS 2024：便攜式風力發電機研究",
    project2Desc:
      "研究不同葉片形狀對便攜式風力發電機功率及光強度嘅影響，提出可再生能源方案。",
    langToggle: "🌐 English",
    demoTitle: "作品詳細",
    navAbout: "關於我",
    navAcademics: "學術成就",
    navActivities: "課外活動",
    navCertificates: "證書",
    navPortfolio: "作品",
    tag1_1: "Python",
    tag1_2: "數據分析",
    tag1_3: "經濟學",
    tag2_1: "科學研究",
    tag2_2: "可再生能源",
    tag2_3: "實驗設計",
    project1Btn: "📊 睇 Demo →",
    project2Btn: "📊 睇 Demo →"
  },
  en: {
    name: "CHON HIM CHEONG",
    title: "F5B 3",
    school:
      "St. Joseph Diocesan College, Fifth School (2025-2027)<br>Yuet Wah College (2020-2025)",
    emailLabel: "isakcheong@gmail.com",
    phoneLabel: "+853 66607526",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    aboutTitle: "📖 About Me",
    aboutText:
      "I plan to major in Data Science and Economics at university. Since F4 (at Yuet Wah College), I participated in a MYS competition and discovered my passion for analyzing numbers. During the summer before transferring schools, I visited Cambridge Education Center to inquire about IAL subjects that combine football and data analysis. I chose Mathematics, Further Mathematics, and Economics as my IAL subjects.",
    aboutText2:
      "In F5, I completed an EPQ project where I conducted data analysis on the transfer fee differences of football players over the past 10 years. My greatest strength is combining my interests with my studies, which makes me enjoy learning even more.",
    academicTitle: "📚 Academic Achievements",
    ialTitle: "🎯 Edexcel IAL Targets",
    ialList: [
      "<strong>Mathematics:</strong> A*",
      "<strong>Further Mathematics:</strong> A",
      "<strong>Economics:</strong> A"
    ],
    epqTitle: "📝 EPQ Research Project",
    epqText:
      "Completed EPQ (Extended Project Qualification) Unit 2 research project, analyzing transfer fee differences of football players over the past 10 years using data analysis techniques.",
    epqTarget: "🎯 Target: A",
    ieltsTitle: "🌏 IELTS Target",
    ieltsText: "Target 7.0",
    ieltsSub:
      "Aiming to achieve fluent and precise language skills to engage with world-class academic theories.",
    ecaTitle: "⚽ Extracurricular Activities",
    eca1Title: "Volunteer Service",
    eca1Text:
      "Actively participated in volunteer services from primary to secondary school, joining environmental improvement groups to develop social and environmental responsibility.",
    eca5Title: "Katso Leadership Program",
    eca5Text:
      "Planned activities as a leader, including charity work and volunteer service components, developing leadership and event planning skills.",
    eca2Title: "Prefect Team",
    eca2Text:
      "Served as a prefect, learning to be impartial and disciplined while balancing rules with peer needs.",
    eca3Title: "Student Union",
    eca3Text:
      "Served as a student union officer, developing leadership and cross-departmental communication skills.",
    eca4Title: "Football Team",
    eca4Text:
      "Member of the school football team, learning the importance of teamwork and tactical execution under pressure.",
    certTitle: "📜 Certificates & Awards",
    certSub:
      "Certificates and awards I have received during my secondary school years (20 items):",
    portfolioTitle: "🚀 Portfolio",
    portfolioSub:
      "Showcasing my programming, multimedia, and competition projects:",
    project1Title: "EPQ Research: Football Transfer Fee Data Analysis",
    project1Desc:
      "Used Python and Excel to analyze football player transfer fee data over the past 10 years, exploring market trends and economic factors.",
    project2Title: "MYS 2024: Portable Wind Turbine Research",
    project2Desc:
      "Investigated the impact of different blade shapes on the power generation and light intensity of a portable wind turbine, proposing renewable energy solutions.",
    langToggle: "🌐 中文",
    demoTitle: "Project Details",
    navAbout: "About",
    navAcademics: "Academics",
    navActivities: "Activities",
    navCertificates: "Certificates",
    navPortfolio: "Portfolio",
    tag1_1: "Python",
    tag1_2: "Data Analysis",
    tag1_3: "Economics",
    tag2_1: "Scientific Research",
    tag2_2: "Renewable Energy",
    tag2_3: "Experimental Design",
    project1Btn: "📊 View Demo →",
    project2Btn: "📊 View Demo →"
  }
};

function toggleLanguage() {
  const lang = currentLang === "zh" ? "en" : "zh";
  currentLang = lang;
  const t = translations[lang];

  document.getElementById("name").textContent = t.name;
  document.getElementById("title").textContent = t.title;
  document.getElementById("school").innerHTML = t.school;
  document.getElementById("emailLabel").textContent = t.emailLabel;
  document.getElementById("phoneLabel").textContent = t.phoneLabel;
  document.getElementById("linkedinLabel").textContent = t.linkedinLabel;
  document.getElementById("githubLabel").textContent = t.githubLabel;
  document.getElementById("aboutTitle").textContent = t.aboutTitle;
  document.getElementById("aboutText").textContent = t.aboutText;
  document.getElementById("aboutText2").textContent = t.aboutText2;
  document.getElementById("academicTitle").textContent = t.academicTitle;
  document.getElementById("ialTitle").textContent = t.ialTitle;
  document.getElementById("ialList").innerHTML = t.ialList
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.getElementById("epqTitle").textContent = t.epqTitle;
  document.getElementById("epqText").textContent = t.epqText;
  document.getElementById("epqTarget").textContent = t.epqTarget;
  document.getElementById("ieltsTitle").textContent = t.ieltsTitle;
  document.getElementById("ieltsText").textContent = t.ieltsText;
  document.getElementById("ieltsSub").textContent = t.ieltsSub;
  document.getElementById("ecaTitle").textContent = t.ecaTitle;
  document.getElementById("eca1Title").textContent = t.eca1Title;
  document.getElementById("eca1Text").textContent = t.eca1Text;
  document.getElementById("eca5Title").textContent = t.eca5Title;
  document.getElementById("eca5Text").textContent = t.eca5Text;
  document.getElementById("eca2Title").textContent = t.eca2Title;
  document.getElementById("eca2Text").textContent = t.eca2Text;
  document.getElementById("eca3Title").textContent = t.eca3Title;
  document.getElementById("eca3Text").textContent = t.eca3Text;
  document.getElementById("eca4Title").textContent = t.eca4Title;
  document.getElementById("eca4Text").textContent = t.eca4Text;
  document.getElementById("certTitle").textContent = t.certTitle;
  document.getElementById("certSub").textContent = t.certSub;
  document.getElementById("portfolioTitle").textContent = t.portfolioTitle;
  document.getElementById("portfolioSub").textContent = t.portfolioSub;
  document.getElementById("project1Title").textContent = t.project1Title;
  document.getElementById("project1Desc").textContent = t.project1Desc;
  document.getElementById("project2Title").textContent = t.project2Title;
  document.getElementById("project2Desc").textContent = t.project2Desc;
  document.getElementById("langToggle").textContent = t.langToggle;
  document.getElementById("demoTitle").textContent = t.demoTitle;
  document.getElementById("navAbout").textContent = t.navAbout;
  document.getElementById("navAcademics").textContent = t.navAcademics;
  document.getElementById("navActivities").textContent = t.navActivities;
  document.getElementById("navCertificates").textContent = t.navCertificates;
  document.getElementById("navPortfolio").textContent = t.navPortfolio;
  document.getElementById("tag1-1").textContent = t.tag1_1;
  document.getElementById("tag1-2").textContent = t.tag1_2;
  document.getElementById("tag1-3").textContent = t.tag1_3;
  document.getElementById("tag2-1").textContent = t.tag2_1;
  document.getElementById("tag2-2").textContent = t.tag2_2;
  document.getElementById("tag2-3").textContent = t.tag2_3;
  document.getElementById("project1Btn").textContent = t.project1Btn;
  document.getElementById("project2Btn").textContent = t.project2Btn;

  renderCertificates();
}

// ============================================================
// 2. 證書資料（20項）
// ============================================================
const certData = [
  {
    img: "https://i.postimg.cc/PxW7FX1r/1-1.png",
    zh: "修業證書： Python 編程語言入門",
    en: "Certificate of Completion: Introduction to Python Programming",
    pages: 2
  },
  {
    img: "https://i.postimg.cc/sgb0jQJw/1-2.png",
    zh: "修業證書： Python 編程語言入門",
    en: "Certificate of Completion: Introduction to Python Programming",
    pages: 2
  },
  {
    img: "https://i.postimg.cc/7Z4nm3mY/2-1.png",
    zh: "廈門大學冬令營結業證書",
    en: "Xiamen University: Winter Camp Certificate of Completion",
    pages: 2
  },
  {
    img: "https://i.postimg.cc/Vsb9wGhY/2-2.png",
    zh: "廈門大學冬令營結業證書",
    en: "Xiamen University: Winter Camp Certificate of Completion",
    pages: 2
  },
  {
    img: "https://i.postimg.cc/Qdg034Hc/3.png",
    zh:
      "廈門大學經濟學院： 2026年廈門大學「AI經濟先鋒」 中學生冬令營未來經濟之星",
    en:
      'School of Economics, Xiamen University: 2026 XMU "AI Economic Pioneer" Winter Camp for Outstanding High School Students',
    pages: 1
  },
  {
    img: "https://i.postimg.cc/K8msRhXH/6.png",
    zh: "IAL Result: Oct 2025",
    en: "IAL Result: Oct 2025",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/HkjXS6XZ/7.png",
    zh: "FISO Bronze Award: Mathematics Category-7",
    en: "FISO Bronze Award: Mathematics Category-7",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/sfwMtpjZ/8.png",
    zh: "MOS Excel Expert 365",
    en: "MOS Excel Expert 365",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/jqgj8tc4/9.png",
    zh: "MOS Excel Associate 2019",
    en: "MOS Excel Associate 2019",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/T392DxKG/10.jpg",
    zh: "PEIC/PTE: Entry 3, CEF B1",
    en: "PEIC/PTE: Entry 3, CEF B1",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/HLNgwkHf/11.jpg",
    zh: "PEIC/PTE: Entry 2, CEF A2",
    en: "PEIC/PTE: Entry 2, CEF A2",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/RVGZDfB3/12.png",
    zh: "服務狀：領袖生（風紀）",
    en: "Certificate of Service: Prefect",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/vTgtNM1B/13.jpg",
    zh: "環保校園嘉Fun獎",
    en: "Prémio Fãs de Escola Ecológica",
    pages: 2
  },
  {
    img: "https://i.postimg.cc/GpXN0Lpk/14.jpg",
    zh: "環保校園嘉Fun獎",
    en: "Prémio Fãs de Escola Ecológica",
    pages: 2
  },
  {
    img: "https://i.postimg.cc/LsVSJF8D/15.jpg",
    zh: "粵華中學23-24年度班際足球中級組亞軍",
    en:
      "Yuet Wah College 2023-2024 Inter-Class Football Intermediate Group Runner-up",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/L6ZMz1sj/16.jpg",
    zh: "粵華中學22-23年度班際足球中級組亞軍",
    en:
      "Yuet Wah College 2022-2023 Inter-Class Football Intermediate Group Runner-up",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/5Nv2fGLr/17.jpg",
    zh: "粵華中學21-22年度班際足球初級組亞軍",
    en: "Yuet Wah College 2021-2022 Junior Inter-Class Football Runner-up",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/Hkwn9KL5/18.png",
    zh: "2324學年慈青奇工房 積極投入獎",
    en: "2324學年慈青奇工房 積極投入獎",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/43XdL5Kq/19.png",
    zh: "2223學年慈青奇工房 熱心服務獎",
    en: "2223學年慈青奇工房 熱心服務獎",
    pages: 1
  },
  {
    img: "https://i.postimg.cc/xCCdY130/20.png",
    zh: "2021學年慈青奇工房 積極投入獎",
    en: "2021學年慈青奇工房 積極投入獎",
    pages: 1
  }
];

// ============================================================
// 3. 證書頁面切換
// ============================================================
let certPage = 1;
const totalCertPages = 2;

function renderCertificates() {
  const lang = currentLang || "zh";
  let html1 = "";
  let html2 = "";

  for (let i = 0; i < certData.length; i++) {
    const cert = certData[i];
    const name = lang === "zh" ? cert.zh : cert.en;
    const pageText =
      cert.pages > 1 ? "📄 第 1-" + cert.pages + " 頁" : "📄 第 1 頁";
    const card = `
            <div class="cert-card">
                <img src="${cert.img}" alt="${name}" class="clickable-img" onclick="openImageModal('${cert.img}')" onerror="this.src='https://via.placeholder.com/300x200/e2e8f0/718096?text=證書'">
                <p>${name}</p>
                <p class="page-label">${pageText}</p>
            </div>
        `;
    if (i < 10) {
      html1 += card;
    } else {
      html2 += card;
    }
  }

  document.getElementById("certGrid1").innerHTML = html1;
  document.getElementById("certGrid2").innerHTML = html2;
}

function changeCertPage(direction) {
  certPage += direction;
  if (certPage < 1) certPage = 1;
  if (certPage > totalCertPages) certPage = totalCertPages;

  document.getElementById("certGrid1").style.display =
    certPage === 1 ? "grid" : "none";
  document.getElementById("certGrid2").style.display =
    certPage === 2 ? "grid" : "none";

  document.getElementById(
    "certPageInfo"
  ).textContent = `第 ${certPage} / ${totalCertPages} 頁`;
  document.getElementById("certPrev").disabled = certPage === 1;
  document.getElementById("certNext").disabled = certPage === totalCertPages;
}

// ============================================================
// 4. Demo 彈窗
// ============================================================
const demoData = {
  project1: {
    title: "EPQ 研究項目：足球轉會費數據分析",
    details: `
            <p><strong>📊 專案概述：</strong></p>
            <p>呢個項目係為咗探討最近10年足球球員轉會費嘅變化趨勢，以及影響轉會費嘅主要經濟及制度因素。</p>
            <br>
            <p><strong>🔧 使用技術：</strong></p>
            <ul>
                <li>Python (Pandas, Matplotlib, Seaborn)</li>
                <li>Excel 數據處理及分析</li>
                <li>數據來源：Transfermarkt 公開數據</li>
                <li>分析範圍：2015-2025 年歐洲五大聯賽轉會</li>
            </ul>
            <br>
            <p><strong>📈 主要發現：</strong></p>
            <ul>
                <li>轉會費喺過去10年有顯著上升趨勢</li>
                <li>底層市場（Bottom 20%）每年通脹率達 26%</li>
                <li>意甲及法甲頂級市場出現「向下收斂」現象</li>
                <li>英超聯賽維持強勁財政實力</li>
            </ul>
            <br>
            <p><strong>📁 相關檔案：</strong></p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <a href="https://drive.google.com/file/d/1KWcI3X87xmEy39FcxwNcOX_2V7I2lZo3/view?usp=drive_link" target="_blank" class="btn" style="background: #e53e3e;">📄 論文 (Essay.pdf)</a>
                <a href="https://drive.google.com/file/d/1UU-_oIDmqS8nK7RpKOjo38-YVWL4EHr7/view?usp=drive_link" target="_blank" class="btn" style="background: #e53e3e;">📄 活動日誌 (Activity Log.pdf)</a>
                <a href="https://drive.google.com/file/d/1caIKbM4ujCN595IO9WN91G6atveuXSRg/view?usp=drive_link" target="_blank" class="btn" style="background: #e53e3e;">📄 簡報 (PPT.pdf)</a>
                <a href="https://drive.google.com/file/d/1ckkTJGVd-ZNvON-vA8a3z0-Wd4WyUW18/view?usp=drive_link" target="_blank" class="btn" style="background: #e53e3e;">📄 計劃書 (Project Proposal.pdf)</a>
                <a href="https://docs.google.com/spreadsheets/d/1SLyCJBVc1EoGk7d_jqS159QATTO8Hroe/edit?usp=drive_link" target="_blank" class="btn" style="background: #38a169;">📊 數據 (Data.xlsx)</a>
            </div>
        `
  },
  project2: {
    title: "MYS 2024：便攜式風力發電機研究",
    details: `
            <p><strong>🌱 專案概述：</strong></p>
            <p>呢個項目研究不同葉片形狀對便攜式風力發電機功率及光強度嘅影響，旨在為澳門提出可再生能源方案。</p>
            <br>
            <p><strong>🔧 研究方法：</strong></p>
            <ul>
                <li>實驗設計：測試 3 種不同葉片形狀</li>
                <li>測量指標：發電功率、光強度</li>
                <li>數據分析：比較不同葉片設計嘅效能</li>
            </ul>
            <br>
            <p><strong>📊 主要發現：</strong></p>
            <ul>
                <li>特定葉片形狀可顯著提升發電效率</li>
                <li>便攜式風力發電機喺澳門具應用潛力</li>
                <li>可再生能源有助減少碳排放</li>
            </ul>
            <br>
            <p><strong>📁 相關檔案：</strong></p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <a href="https://drive.google.com/file/d/1U137Owv3fYL16m5ciLLC6a6dMZ7Jzhf5/view?usp=drive_link" target="_blank" class="btn" style="background: #e53e3e;">📄 MYS 2024 報告 (MYS 2024.pdf)</a>
                <a href="https://docs.google.com/spreadsheets/d/11w2nFf5VcbUKe87EAPDHyjDyltvQ2Iar/edit?usp=drive_link" target="_blank" class="btn" style="background: #38a169;">📊 MYS 2024 數據 (Data.xlsx)</a>
                <a href="https://docs.google.com/presentation/d/1J6wJ5IsCbcTspp41nW2Qf-mb7HFtilVW/edit?usp=drive_link" target="_blank" class="btn" style="background: #e53e3e;">📄 MYS 2024 簡報 (Presentation.pdf)</a>
            </div>
        `
  }
};

function openDemo(projectId) {
  const data = demoData[projectId];
  if (!data) return;

  document.getElementById("demoTitle").textContent = data.title;
  document.getElementById("demoBody").innerHTML = data.details;
  document.getElementById("demoModal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeDemo() {
  document.getElementById("demoModal").style.display = "none";
  document.body.style.overflow = "auto";
}

// ============================================================
// 5. 圖片放大功能
// ============================================================
function openImageModal(src) {
  document.getElementById("imageModalSrc").src = src;
  document.getElementById("imageModal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeImageModal() {
  document.getElementById("imageModal").style.display = "none";
  document.body.style.overflow = "auto";
}

// ============================================================
// 6. 關閉功能（點擊外面 / ESC 鍵）
// ============================================================
window.onclick = function (event) {
  const demoModal = document.getElementById("demoModal");
  const imageModal = document.getElementById("imageModal");
  if (event.target === demoModal) {
    closeDemo();
  }
  if (event.target === imageModal) {
    closeImageModal();
  }
};

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeDemo();
    closeImageModal();
  }
});

// ============================================================
// 7. 平滑滾動（導航欄）
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const topBarHeight = document.querySelector(".top-bar").offsetHeight;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          topBarHeight -
          20;
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});

// ============================================================
// 8. 初始化
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  renderCertificates();
  changeCertPage(0);
});