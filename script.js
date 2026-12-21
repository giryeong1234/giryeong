(function () {
  "use strict";

  // 1. Theme Toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("gp-theme", next);
      } catch (e) {}
    });
  }

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function closeMenu() {
    if (!siteNav || !menuToggle) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  // 3. Experience Category Filter
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const expEntries = Array.from(document.querySelectorAll("#experience-list .exp-entry"));

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach(function (other) {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });

      expEntries.forEach(function (entry) {
        const category = entry.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        entry.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) {
          entry.classList.add("is-visible");
        }
      });
    });
  });

  // 4. Subtle Scroll Reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // 5. Active Navigation Scrollspy
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }

  // 6. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  // 7. Scroll Progress Hairline
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    const updateProgress = function () {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // 8. Print / Save CV
  const printBtn = document.getElementById("print-cv");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // 9. Complete Bilingual EN / KO Switcher
  const langToggle = document.getElementById("lang-toggle");
  const enTitle = document.title;
  const koTitle = "박기령 (Daniel Park) — 영양학 & 연구 포트폴리오";

  const koDict = {
    "skip": "본문으로 바로가기",
    "brand.text": "박기령",
    "nav.experience": "경력",
    "nav.leadership": "리더십",
    "nav.projects": "프로젝트",
    "nav.about": "프로필",
    "nav.education": "학력",
    "nav.highlights": "소식",
    "nav.connect": "연락하기",

    "hero.status": "영양학 전공 · 모나쉬 대학교 (Monash University)",
    "hero.title": "박기령 <span class=\"hero-nickname\">(Daniel)</span>",
    "hero.degree": "영양학 학사 (Bachelor of Nutrition Science)",
    "hero.location": "호주 멜버른",
    "hero.pronouns": "남성 (He/Him)",
    "hero.lead":
      "<strong>모나쉬 대학교(Monash University)</strong> 영양학 학사 및 하계 연구 장학생으로, 근거 기반 영양학 연구, 한영 B2B 통역, 그리고 호주·한국·캄보디아에서의 현장 운영 리더십 경험을 결합해 나가고 있습니다.",
    "hero.linkedin": "LinkedIn",
    "hero.print": "CV 인쇄 / PDF 저장",
    "hero.github": "GitHub &rarr;",

    "dossier.eyebrow": "핵심 프로필 요약",
    "dossier.research": "연구",
    "dossier.research.val": "하계 연구 장학생 — 교대근무자 수면 및 식습관 패턴 연구 (Maxine Bonham 교수 지도)",
    "dossier.institution": "소속",
    "dossier.institution.val": "모나쉬 대학교 · 임상의학부 (School of Clinical Sciences)",
    "dossier.governance": "교내 활동",
    "dossier.governance.val": "SEEC 2학년 학생대표 · MNDS 재무 · AIS 또래 멘토 · UMAC 국제학생 홍보대사",
    "dossier.languages": "언어",
    "dossier.languages.val": "영어 · 한국어 (원어민 수준 이중언어 · KOTRA B2B 통역)",

    "metric.scholar.val": "모나쉬 장학생",
    "metric.scholar": "하계 연구 장학금 (Summer Vacation Research Scholarship)",
    "metric.countries.val": "3개국 경험",
    "metric.countries": "호주 · 한국 · 캄보디아 실무 경력",
    "metric.bilingual.val": "한 / 영",
    "metric.bilingual": "이중언어 및 KOTRA B2B 통역",
    "metric.roles.val": "교내 4개 직책",
    "metric.roles": "SEEC · MNDS 재무 · AIS · UMAC",

    "exp.eyebrow": "주요 경력",
    "exp.title": "연구, B2B 통역, 그리고 현장 운영 리더십.",
    "exp.filter.all": "전체 경력",
    "exp.filter.research": "연구 &amp; 통역",
    "exp.filter.ops": "F&amp;B &amp; 운영",

    "exp.monash.period": "2026년 11월 &ndash; 현재",
    "exp.monash.place": "호주 멜버른",
    "exp.monash.type": "연구 장학금",
    "exp.monash.badge": "연구 장학 프로그램",
    "exp.monash.role": "하계 연구 장학생 (Summer Vacation Research Scholar)",
    "exp.monash.org": "모나쉬 대학교 · 영양·식이·식품학과 (Department of Nutrition, Dietetics and Food)",
    "exp.monash.desc":
      "모나쉬 대학교 임상의학부 <strong>하계 연구 장학금(Summer Vacation Research Scholarship)</strong>에 선발되어, <strong>Maxine Bonham 교수</strong> 지도 아래 영양 및 건강 행동 연구에 참여하고 있습니다.",
    "exp.monash.spec1.k": "연구 주제",
    "exp.monash.spec1.v": "체중 감량 중재 프로그램에 참여하는 교대근무자의 수면 및 식습관 패턴 분석",
    "exp.monash.spec2.k": "연구 방법",
    "exp.monash.spec2.v": "액티그래피(Actigraphy) 데이터셋, 수면·활동 일지 분석 및 영양학 문헌 고찰",
    "exp.monash.tags":
      "<span>영양학 연구</span><span>액티그래피 데이터</span><span>임상 연구</span><span>문헌 고찰</span>",

    "exp.kotra.period": "2026년 11월",
    "exp.kotra.place": "호주 멜버른",
    "exp.kotra.type": "계약직 · 현장 근무",
    "exp.kotra.role": "B2B 비즈니스 통역사",
    "exp.kotra.org": "KOTRA (대한무역투자진흥공사)",
    "exp.kotra.desc":
      "한국 제조·수출 기업과 호주 현지 바이어 간의 B2B 수출 상담회에서 한·영 순차통역을 수행했습니다.",
    "exp.kotra.b1":
      "제품 포지셔닝, 단가, 최소주문수량(MOQ), 인코텀즈(Incoterms), 수입 규제, 유통 채널 및 후속 계약 논의를 원활히 중개했습니다.",
    "exp.kotra.b2":
      "정확하고 중립적인 통역과 철저한 기밀 유지를 바탕으로 KOTRA 공식 상담 일지를 작성했습니다.",
    "exp.kotra.tags":
      "<span>순차통역</span><span>B2B 수출 상담</span><span>한국어 &harr; 영어</span>",

    "exp.hgg.period": "2025년 10월 &ndash; 현재",
    "exp.hgg.place": "호주 멜버른",
    "exp.hgg.type": "파트타임 · 2개 직무",
    "exp.hgg.role": "한국관 (Han Guuk Gwan)",
    "exp.hgg.org": "시니어 홀 팀원 및 신입 트레이너로 승진",
    "exp.hgg.s1.role": "시니어 홀 팀원 &amp; 트레이너",
    "exp.hgg.s1.date": "2026년 8월 &ndash; 현재",
    "exp.hgg.s1.desc":
      "신규 직원의 고객 응대 기준, POS 시스템, 메뉴 지식 및 홀 운영 전반에 대한 온보딩과 교육을 담당합니다. 피크 시간대 홀과 주방 간 협업을 조율하고 고객 문의를 신속하게 해결합니다.",
    "exp.hgg.s2.role": "홀 팀원 (Front of House)",
    "exp.hgg.s2.date": "2025년 10월 &ndash; 2026년 7월",
    "exp.hgg.s2.desc":
      "바쁜 한식·중식 레스토랑 현장에서 테이블 회전 관리, 정확한 주문·결제 처리 및 실시간 주방 소통을 통해 신속하고 친절한 서비스를 제공했습니다.",

    "exp.ceylon.period": "2024년 6월 &ndash; 2025년 4월",
    "exp.ceylon.place": "대한민국 인천",
    "exp.ceylon.type": "승진 · 4개 직무",
    "exp.ceylon.role": "더 실론 (The Ceylon)",
    "exp.ceylon.org": "카페 운영 전반, 재무 관리 및 팀 리더십",
    "exp.ceylon.s1.role": "어시스턴트 매니저 <span class=\"step-qualifier\">(계약직 · 원격)</span>",
    "exp.ceylon.s1.date": "2025년 2월 &ndash; 2025년 4월",
    "exp.ceylon.s1.desc":
      "호주에서 원격으로 매장 운영의 연속성을 지원하며, 후임 매니저와 직원 멘토링, 근무표·교육 기준 관리 및 해외 이해관계자 소통을 조율했습니다.",
    "exp.ceylon.s2.role": "매니저 <span class=\"step-qualifier\">(정규직)</span> &amp; 베이커 <span class=\"step-qualifier\">(파트타임)</span>",
    "exp.ceylon.s2.date": "2024년 8월 &ndash; 2025년 2월",
    "exp.ceylon.s2.desc":
      "일일 매장 운영, 인력 관리, 재무 관리, 전략 기획 및 매장 내 베이킹(2024.09–2025.02)을 총괄하며 운영 효율성, 매출 성장 및 고객 재방문율을 높였습니다.",
    "exp.ceylon.s3.role": "홀 스태프 (Front of House) <span class=\"step-qualifier\">(정규직)</span>",
    "exp.ceylon.s3.date": "2024년 6월 &ndash; 2024년 7월",
    "exp.ceylon.s3.desc":
      "카운터 응대, POS 결제, 주방 협업 및 지역 기반 소셜미디어 마케팅을 지원했습니다.",

    "exp.mission.period": "2023년 7월 &ndash; 2023년 10월",
    "exp.mission.place": "캄보디아 프놈펜",
    "exp.mission.type": "파트타임 · 현장 근무",
    "exp.mission.role": "식음료(F&amp;B) 어시스턴트",
    "exp.mission.org": "미션 카페 (Mission Cafe)",
    "exp.mission.desc":
      "카운터 운영, 에스프레소 및 음료 제조, 매장 위생 관리와 함께 주간 점심 피크 타임 및 케이터링 운영을 지원했습니다.",

    "lead.eyebrow": "리더십 및 거버넌스",
    "lead.title": "학생 대표이자 모나쉬 영양학 커뮤니티의 실무 리더.",

    "lead.1.tag": "학부 위원회 대표",
    "lead.1.date": "2025 &ndash; 2026",
    "lead.1.role": "학생 대표 &mdash; SEEC",
    "lead.1.org": "학생 경험 및 참여 위원회 (SEEC) · 모나쉬 대학교 영양학과",
    "lead.1.desc":
      "1학년(2025) 및 2학년(2026) 학생 대표로 연속 선출되어, 동기 학생들의 의견을 수렴하고 교수진과 협력해 교과과정 개선 및 학생 참여 확대를 이끌고 있습니다.",

    "lead.2.tag": "재무 총괄",
    "lead.2.date": "2025년 11월 &ndash; 2026년 10월",
    "lead.2.role": "재무 이사 (Treasurer)",
    "lead.2.org": "모나쉬 영양·식이학회 (MNDS)",
    "lead.2.desc":
      "연간 학회 예산 편성, 동아리 지원금 정산, 재무 보고 및 <em>영양학 다양성 기념 컨퍼런스(Celebrating Diversity in Nutrition Conference)</em> 베이크 세일 모금 행사를 총괄합니다.",

    "lead.3.tag": "신입생 멘토링",
    "lead.3.date": "2026년 1학기",
    "lead.3.role": "또래 멘토 &mdash; Jump-start",
    "lead.3.org": "학생 지원 및 포용 부서 (AIS) · 모나쉬 대학교",
    "lead.3.desc":
      "클레이튼(Clayton) 캠퍼스 Jump-start 프로그램에서 신입생 20명의 멘토를 맡아 오리엔테이션 준비 워크숍과 첫 학기 적응 멘토링을 이끌었습니다.",

    "lead.4.tag": "학교 홍보대사",
    "lead.4.date": "2025년 7월 &ndash; 현재",
    "lead.4.role": "국제학생 홍보대사 (International Student Ambassador)",
    "lead.4.org": "대학 마케팅·커뮤니케이션처 (UMAC) · 모나쉬 대학교",
    "lead.4.desc":
      "오픈 데이(Open Day), 캠퍼스 투어, 웨비나, 학생 패널 및 예비 입학생 대상 홍보 캠페인에서 모나쉬 국제학생 커뮤니티를 대표합니다.",

    "proj.eyebrow": "주요 프로젝트",
    "proj.title": "영양학 지식, 웹 플랫폼, 그리고 교육을 실천으로 연결.",

    "proj.1.date": "2026년 7월 &ndash; 2026년 9월",
    "proj.1.assoc": "모나쉬 대학교",
    "proj.1.title": "MNDS &times; MSA InstaCook 쿠킹 프로그램",
    "proj.1.desc":
      "<strong>모나쉬 영양·식이학회(MNDS)</strong>와 <strong>총학생회(MSA) 리더십·봉사부</strong>의 협업으로 학생 대상 실용 영양 쿠킹 클래스를 공동 기획·진행했습니다.",
    "proj.1.p1":
      "학생들이 부담 없이 따라 할 수 있는 가성비 레시피(<em>허니 소이 두부 덮밥</em>, <em>피넛버터 크런치 바</em>)를 개발했습니다.",
    "proj.1.p2":
      "3개월 기획 기간 동안 식재료 조달, 식품 안전 가이드, 자원봉사자 운영 및 현장 진행 전반을 총괄했습니다.",
    "proj.1.tags": "<span>영양 교육</span><span>식생활 문해력</span><span>행사 운영</span>",

    "proj.2.date": "2025 &ndash; 현재",
    "proj.2.assoc": "웹 애플리케이션",
    "proj.2.title": "Nutrificient &mdash; 영양 컨설팅·서비스 플랫폼",
    "proj.2.desc":
      "<strong>React 19</strong>와 <strong>React Router</strong>를 활용해 멀티페이지 영양 컨설팅 및 서비스 웹 애플리케이션을 직접 설계·구축하고 Cloudflare Pages에 배포했습니다.",
    "proj.2.p1":
      "서비스(Services), 컨설팅(Consulting), 블로그(Blog), 소개(About), 문의(Contact) 전용 라우팅 구조를 설계했습니다.",
    "proj.2.p2":
      "영양 서비스 정보를 명확하게 전달하고 사용자 접근성을 높이는 반응형 프론트엔드를 구현했습니다.",
    "proj.2.link": "라이브 웹앱 보기 &rarr;",
    "proj.2.tags": "<span>React 19</span><span>웹 개발</span><span>영양 컨설팅</span>",

    "proj.3.date": "2023년 9월 &ndash; 2023년 11월",
    "proj.3.assoc": "IB 디플로마",
    "proj.3.title": "Grace 초등 기초 영어 교육 프로그램",
    "proj.3.desc":
      "캄보디아 프놈펜 <strong>Grace Mission International School</strong> 초등학생을 위한 체계적인 기초 영어 커리큘럼을 주도적으로 기획·운영했습니다.",
    "proj.3.p1":
      "학교 행정진 및 교사들과 협력해 교육팀을 구성하고 명확한 학습 목표를 수립했습니다.",
    "proj.3.p2":
      "정기적인 학습 성취도 평가를 진행하며 학생별 성장에 맞춰 수업 계획을 지속적으로 개선했습니다.",
    "proj.3.tags": "<span>커리큘럼 기획</span><span>프로젝트 관리</span><span>팀 리더십</span>",

    "about.eyebrow": "프로필 및 전문 분야",
    "about.title": "임상 영양학, 식생활 문해력, 그리고 운영 역량의 결합.",
    "about.p1":
      "모나쉬 대학교 임상의학부에서 <strong>영양학 학사(Bachelor of Nutrition Science)</strong> 2학년에 재학 중입니다. <strong>영양·식이·식품학과 하계 연구 장학금</strong>에 선발되어, 현재 체중 감량 중재 프로그램에 참여하는 교대근무자의 수면 및 식습관 패턴을 연구하고 있습니다.",
    "about.p2":
      "임상 연구를 넘어, 과학적 영양 근거를 누구나 실천할 수 있는 합리적인 식습관으로 풀어내는 일에 집중하고 있습니다. MNDS·MSA 학생 쿠킹 워크숍 공동 운영부터 신입생 멘토링, 학생 경험·참여 위원회(SEEC) 대표 활동까지 폭넓게 참여하고 있습니다.",
    "about.p3":
      "호주·한국·캄보디아에서의 식음료 매장 운영 및 관리 경험과 KOTRA 한영 B2B 통역 경험을 바탕으로, 연구와 리더십 현장에 침착한 실행력, 재무적 책임감, 그리고 다문화 소통 역량을 더합니다.",

    "focus.1.title": "영양 및 건강 연구",
    "focus.1.desc": "수면·활동 일지 분석, 액티그래피 데이터 워크플로우, 식이·생활습관 패턴 연구 및 근거 문헌 고찰.",
    "focus.2.title": "식생활 문해력 및 커뮤니티 교육",
    "focus.2.desc": "접근성 높은 쿠킹 워크숍, 합리적 예산의 학생 영양 교육 및 캠퍼스 건강 증진 활동.",
    "focus.3.title": "운영·재무 관리 및 이중언어 소통",
    "focus.3.desc": "학회 예산 및 지원금 정산, F&amp;B 매장 운영 총괄, 그리고 한·영 B2B 비즈니스 통역.",

    "cap.skills": "핵심 역량",
    "cap.skills.list":
      "영양학 연구 &middot; 근거 기반 실무 &middot; 액티그래피 및 문헌 고찰 &middot; 영양 교육 &middot; 재무 분석 및 예산 관리 &middot; Microsoft Excel &middot; 프로젝트 관리 &middot; F&amp;B 운영 관리 &middot; 직원 교육 &middot; 한·영 순차통역",
    "cap.languages": "구사 언어",
    "cap.lang.en": "영어 (English)",
    "cap.lang.en.level": "원어민 / 이중언어 수준",
    "cap.lang.ko": "한국어",
    "cap.lang.ko.level": "원어민 / 이중언어 수준",

    "edu.eyebrow": "학력 및 자격",
    "edu.title": "학문적 기반과 지속적인 전문 역량 개발.",
    "edu.col.degrees": "학력 사항",
    "edu.col.certs": "주요 자격 및 수료",

    "edu.1.school": "모나쉬 대학교 (Monash University)",
    "edu.1.date": "2025년 2월 &ndash; 2027년 12월",
    "edu.1.degree": "영양학 학사 (Bachelor of Nutrition Science)",
    "edu.1.detail": "임상의학부 (School of Clinical Sciences) · 영양·식이·식품학과",
    "edu.1.grade": "성적: 최우등 평균 (WAM 80+ · 한국 기준 평균 A+)",

    "edu.2.school": "국제 바칼로레아 (IB)",
    "edu.2.date": "2022년 8월 &ndash; 2024년 6월",
    "edu.2.degree": "이중언어 디플로마 (Bilingual Diploma)",
    "edu.2.detail": "캄보디아 지역사회 교육 리더십 활동과 함께 이중언어 IB 과정을 이수했습니다.",

    "cert.1.title": "기업 재무 기초 (Corporate Finance Foundations)",
    "cert.1.issuer": "Corporate Finance Institute&reg; (CFI) · Microsoft Excel",
    "cert.1.date": "2025년 12월",

    "cert.2.title": "생성형 AI 커리어 필수 과정 (Career Essentials in Generative AI)",
    "cert.2.issuer": "Microsoft",
    "cert.2.date": "2025년 12월",

    "cert.more": "LinkedIn에서 전체 자격 및 수료증 7건 모두 보기 &rarr;",

    "high.eyebrow": "최근 소식",
    "high.title": "캠퍼스와 커뮤니티에서의 주요 기록.",

    "high.1.tag": "쿠킹 워크숍",
    "high.1.title": "MNDS &times; MSA 학생 쿠킹 클래스",
    "high.1.desc": "학생들과 함께 허니 소이 두부 덮밥과 피넛버터 크런치 바를 만드는 실용 쿠킹 클래스를 공동 진행했습니다.",
    "high.1.cta": "LinkedIn 게시물 보기 &rarr;",

    "high.2.tag": "자원봉사",
    "high.2.title": "모나쉬 대학교 오픈 데이 (Open Day)",
    "high.2.desc": "영양·식이·식품학과 교수진 및 스태프와 함께 예비 학생과 학부모를 맞이하는 봉사활동에 참여했습니다.",
    "high.2.cta": "LinkedIn 게시물 보기 &rarr;",

    "high.3.tag": "컨퍼런스 &amp; 모금",
    "high.3.title": "영양학 다양성 기념 컨퍼런스",
    "high.3.desc": "모나쉬 영양·식이학과의 지원 속에 MNDS 협업 베이크 세일 모금 행사를 기획·운영했습니다.",
    "high.3.cta": "LinkedIn 게시물 보기 &rarr;",

    "contact.eyebrow": "연락하기",
    "contact.title": "영양학 연구 협업, 커뮤니티 프로젝트 및 졸업 후 기회에 열려 있습니다.",
    "contact.desc":
      "영양학 연구, 식생활 문해력 프로그램, 또는 모나쉬·멜버른 영양학 커뮤니티 협업에 관심이 있으시다면 언제든 편하게 연락해 주세요.",
    "contact.linkedin": "LinkedIn 메시지 보내기",
    "contact.github": "GitHub 프로필",

    "footer.copy": "박기령 (Daniel Park) &middot; 호주 멜버른",
    "footer.top": "맨 위로 &uarr;"
  };

  // Capture original English HTML once before any translation
  const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
  i18nNodes.forEach(function (el) {
    el.dataset.enHtml = el.innerHTML;
  });

  function applyLang(lang) {
    const isKo = lang === "ko";
    document.documentElement.setAttribute("lang", isKo ? "ko" : "en");
    document.title = isKo ? koTitle : enTitle;

    i18nNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (isKo && Object.prototype.hasOwnProperty.call(koDict, key)) {
        el.innerHTML = koDict[key];
      } else if (el.dataset.enHtml !== undefined) {
        el.innerHTML = el.dataset.enHtml;
      }
    });

    if (langToggle) {
      langToggle.textContent = isKo ? "EN" : "한국어";
    }
    try {
      localStorage.setItem("gp-lang", isKo ? "ko" : "en");
    } catch (e) {}
  }

  if (langToggle) {
    let savedLang = "en";
    try {
      savedLang = localStorage.getItem("gp-lang") || "en";
    } catch (e) {}
    if (savedLang === "ko") applyLang("ko");

    langToggle.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("lang") === "ko" ? "ko" : "en";
      applyLang(current === "ko" ? "en" : "ko");
    });
  }
})();
