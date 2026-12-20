import { type Messages, numbers } from "./types.js";

const { num, pct, int, millions } = numbers("tr-TR");

function testsPhrase(ratio: number): string {
  if (ratio <= 0) return "hiç test dosyası yok";
  const every = Math.max(1, Math.round(1 / ratio));
  return every === 1 ? "her kaynak dosyaya yaklaşık 1 test dosyası" : `her ${every} kaynak dosyaya yaklaşık 1 test dosyası`;
}

const yn = (b: boolean) => (b ? "var" : "yok");

export const tr: Messages = {
  locale: "tr-TR",

  stack: {
    next: "Next.js",
    reactVite: "React + Vite",
    react: "React",
    unknown: "Bilinmeyen yapı",
    router: { app: "app router", pages: "pages router", both: "app + pages router" },
    typescript: "TypeScript",
    javascript: "JavaScript",
  },

  apps: {
    "twentyhq/twenty": { short: "CRM", long: "Açık kaynak CRM" },
    "formbricks/formbricks": { short: "anketler", long: "Anket ve deneyim yönetimi platformu" },
    "calcom/cal.com": { short: "randevu planlama", long: "Randevu planlama altyapısı" },
    "openstatusHQ/openstatus": { short: "durum sayfaları", long: "Uptime izleme ve durum sayfaları" },
    "excalidraw/excalidraw": { short: "beyaz tahta", long: "Ortak çalışmalı beyaz tahta" },
  },

  dimension: {
    typeSafety: "Tip güvenliği",
    testing: "Testler",
    componentSize: "Bileşen boyutu",
    lintDiscipline: "Lint disiplini",
    tooling: "Araçlar",
  },

  explain: {
    typeSafety: "TypeScript'in hataları kullanıcılar görmeden ne kadar iyi yakalayabildiği. Tipler `any` ile atlandığında ya da hatalar `@ts-ignore` ile gizlendiğinde düşer.",
    testing: "Kodunun ne kadarının otomatik testlerle korunduğu. Testler, kodu değiştirdiğinde bozulan yerleri yakalar.",
    componentSize: "Bileşenlerin okunacak, incelenecek ve yeniden kullanılacak kadar küçük olup olmadığı. Hatalar en çok çok uzun bileşenlerde saklanır.",
    lintDiscipline: "Linter uyarılarının düzeltilmek yerine ne sıklıkla `eslint-disable` ile kapatıldığı.",
    tooling: "Kimsenin hatırlamasına gerek kalmadan kaliteyi koruyan otomatik kontroller: linter, formatter, commit öncesi kontroller ve CI'da tip kontrolü.",
  },

  grade: { A: "Mükemmel", B: "İyi", C: "Orta", D: "Geliştirilmeli", F: "Zayıf" },
  status: { great: "Harika", good: "İyi", fair: "Orta", needsWork: "Geliştirilmeli" },

  fix: {
    strict: () => ({
      title: "TypeScript strict modunu aç",
      detail: 'tsconfig.json dosyasında `"strict": true` ayarla; böylece TypeScript eksik null kontrollerini ve tipsiz değerleri yakalar. En iyi 5 uygulamanın hepsi bunu kullanıyor.',
    }),
    any: (m, b) => ({
      title: "`any` yerine gerçek tipler kullan",
      detail: `\`any\`, o değer için tip kontrolünü kapatır. Sende 1.000 satırda ${num(m.anyPerKloc)} tane var; en iyi uygulamalarda ${num(b.anyPerKloc)}. Yerine gerçek tipler ya da kontrolle birlikte \`unknown\` kullan.`,
    }),
    tsSuppress: (m, b) => ({
      title: "`@ts-ignore` / `@ts-expect-error` yorumlarını kaldır",
      detail: `Bu yorumlar tip hatalarını düzeltmek yerine gizler. Sende 1.000 satırda ${num(m.tsSuppressPerKloc)} tane var; en iyi uygulamalarda ${num(b.tsSuppressPerKloc)}.`,
    }),
    tests: (m, b) => ({
      title: m.testFiles === 0 ? "İlk testlerini yaz" : "Daha fazla test yaz",
      detail: `${m.testFiles === 0 ? `${int(m.sourceFiles)} kaynak dosyan var ama henüz hiç test dosyan yok` : `${int(m.sourceFiles)} kaynak dosyaya ${int(m.testFiles)} test dosyan var`}; en iyi uygulamalarda ${testsPhrase(b.testRatio)} düşüyor. Önce hook ve utils'teki mantığı, sonra en önemli akışları (kayıt, ödeme) test et.`,
    }),
    components: (m, b) => ({
      title: "Büyük bileşenleri böl",
      detail: `Bileşenlerinin ${pct(m.largeComponentShare)} kadarı 300 satırı geçiyor (en iyi uygulamalarda ${pct(b.largeComponentShare)}), tipik bir bileşenin ${int(m.medianComponentLines)} satır (en iyi uygulamalarda ${int(b.medianComponentLines)}). Parçaları daha küçük bileşenlere, mantığı hook'lara taşı.`,
    }),
    eslintDisable: (m, b) => ({
      title: "Lint kurallarını satır içinde kapatmayı bırak",
      detail: `\`eslint-disable\`, bir uyarıyı düzeltmek yerine susturur. Sende 1.000 satırda ${num(m.eslintDisablePerKloc)} tane var; en iyi uygulamalarda ${num(b.eslintDisablePerKloc)}. Kodu düzelt; ekip kurala katılmıyorsa kuralı ayar dosyasından kapat.`,
    }),
    lint: () => ({
      title: "Bir linter ekle",
      detail: "Linter, sık yapılan hataları sen yazarken yakalar. React kurallarıyla ESLint, Biome ya da Oxlint ekle. En iyi 5 uygulamanın hepsinde var.",
    }),
    format: () => ({
      title: "Bir formatter ekle",
      detail: "Formatter, kod stilini her yerde aynı tutar; böylece code review'da önemli şeylere odaklanılır. Prettier ya da Biome ekle.",
    }),
    gitHooks: () => ({
      title: "Her commit'ten önce kodu kontrol et",
      detail: "Linter ve formatter'ı her commit'ten önce otomatik çalıştır: husky + lint-staged ya da lefthook ile.",
    }),
    ciTypecheck: () => ({
      title: "CI'da tip kontrolü yap",
      detail: "CI'da (örneğin GitHub Actions) `tsc --noEmit` çalıştır; böylece tip hataları birleştirilemez.",
    }),
  },

  compare: {
    typeSafety: (m, b) => ({
      you: `1.000 satırda ${num(m.anyPerKloc)} \`any\`, strict mod ${m.tooling.strictTs === null ? "bilinmiyor" : m.tooling.strictTs ? "açık" : "kapalı"}`,
      top: `1.000 satırda ${num(b.anyPerKloc)} \`any\`, strict mod açık`,
    }),
    testing: (m, b) => ({
      you: m.testFiles === 0 ? `henüz test dosyası yok (${int(m.sourceFiles)} kaynak dosya)` : `${int(m.sourceFiles)} kaynak dosyaya ${int(m.testFiles)} test dosyası (${testsPhrase(m.testRatio)})`,
      top: testsPhrase(b.testRatio),
    }),
    componentSize: (m, b) => ({
      you: `bileşenlerin ${pct(m.largeComponentShare)} kadarı 300 satırın üstünde, tipik bileşen ${int(m.medianComponentLines)} satır`,
      top: `${pct(b.largeComponentShare)} kadarı 300 satırın üstünde, tipik bileşen ${int(b.medianComponentLines)} satır`,
    }),
    lintDiscipline: (m, b) => ({
      you: `1.000 satırda ${num(m.eslintDisablePerKloc)} \`eslint-disable\``,
      top: `1.000 satırda ${num(b.eslintDisablePerKloc)}`,
    }),
    tooling: (m) => {
      const t = m.tooling;
      return {
        you: `linter ${yn(t.lint)}, formatter ${yn(t.format)}, commit öncesi kontrol ${yn(t.gitHooks)}, CI'da tip kontrolü ${yn(t.ciTypecheck)}`,
        top: "çoğunda 4'ü de var",
      };
    },
  },

  verdict: {
    ahead: "Kodun, en iyi açık kaynak frontend uygulamaları kadar iyi ya da daha iyi. Tebrikler.",
    close: "Kodun, en iyi açık kaynak frontend uygulamalarına çok yakın.",
    behind: (gap, fixes, gain) =>
      `Kodun, en iyi açık kaynak frontend uygulamalarının ${gap} puan gerisinde. 3. sayfadaki ${fixes === 1 ? "düzeltmeyi" : `${fixes} düzeltmeyi`} yaparsan yaklaşık ${gain} puan kazanırsın.`,
  },

  terminal: {
    summary: (files, kloc) => `${int(files)} dosya · ${kloc} bin satır`,
    grade: (g) => `Not: ${g}`,
    topAverage: (n) => `en iyi 5 açık kaynak uygulamanın ortalaması ${n}`,
    ref: (n) => `en iyi ${n}`,
    topFixes: (n) => (n === 1 ? "Öncelikli düzeltme" : `Öncelikli ${n} düzeltme`),
    points: (n) => `+${n} puan`,
    nothingToFix: "Düzeltilmesi gereken önemli bir şey yok. En iyi uygulamalarla aynı seviyedesin.",
    smallProject: (files) => `Sadece ${files} kaynak dosya var: çok küçük projelerde skor daha az güvenilir.`,
    comparedWith: (names) => `Karşılaştırılanlar: ${names}.`,
    local: "Her şey senin bilgisayarında çalıştı, hiçbir şey yüklenmedi.",
    localRemote: "Kod indirildi, senin bilgisayarında puanlandı ve silindi. Hiçbir şey yüklenmedi.",
  },

  steps: {
    detect: "Proje tanınıyor",
    read: "Kaynak dosyalar okunuyor",
    readDone: (files, lines) => `${int(files)} dosya okundu (${lines} satır)`,
    types: "Tip güvenliği kontrol ediliyor",
    typesDone: (any, suppress) => `Tip güvenliği kontrol edildi: 1.000 satırda ${any} \`any\`, ${int(suppress)} gizlenmiş tip hatası`,
    tests: "Testler aranıyor",
    testsDone: (tests) => (tests === 0 ? "Testler kontrol edildi: test dosyası bulunamadı" : `Testler kontrol edildi: ${int(tests)} test dosyası bulundu`),
    components: "Bileşenler ölçülüyor",
    componentsDone: (count, typical) => `${int(count)} bileşen ölçüldü (tipik uzunluk: ${int(typical)} satır)`,
    tooling: "Linter, formatter, commit kontrolü ve CI kontrol ediliyor",
    toolingDone: (found) => `Araçlar kontrol edildi: 4 araçtan ${found} tanesi var`,
    compare: "En iyi 5 açık kaynak frontend uygulamasıyla karşılaştırılıyor",
    compareDone: (lines) => `En iyi 5 uygulamayla karşılaştırıldı (önceden ölçülmüş ${millions(lines)} milyon satır)`,
    score: "Skor hesaplanıyor",
    scoreDone: (score, grade) => `Skor hesaplandı: ${score}/100, not ${grade}`,
    download: (repo) => `${repo} GitHub'dan indiriliyor`,
    downloadDone: (repo, ref) => (ref === "HEAD" ? `${repo} indirildi` : `${repo} indirildi (${ref})`),
    app: "Uygulama aranıyor",
    appDone: (app) => (app ? `Uygulama bulundu: ${app}` : "Uygulama repo kökünde bulundu"),
  },

  markdown: {
    score: (score, grade, topAvg) => `**Skor: ${score}/100 · Not: ${grade}** (en iyi 5 açık kaynak uygulamanın ortalaması ${topAvg})`,
    summary: (source, tests, kloc, date) => `${int(source)} kaynak dosya · ${int(tests)} test dosyası · ${kloc} bin satır · ${date}`,
    scores: "Skorlar",
    columns: { area: "Alan", weight: "Ağırlık", you: "Sen", topAvg: "En iyi 5 ortalaması", metric: "Ölçüm", topMedian: "En iyi 5 (medyan)" },
    topFixes: "Önce neyi düzeltmelisin",
    points: (n) => `+${n} puan`,
    nothingToFix: "Düzeltilmesi gereken önemli bir şey yok. En iyi uygulamalarla aynı seviyedesin.",
    metrics: "Ölçümler",
    metricRows: {
      any: "1.000 satırda `any`",
      tsSuppress: "1.000 satırda `@ts-ignore` / `@ts-expect-error`",
      eslintDisable: "1.000 satırda `eslint-disable`",
      testRatio: "Test dosyası / kaynak dosya",
      largeComponents: "300 satırı geçen bileşenler",
      medianComponent: "Tipik bileşen uzunluğu (satır)",
    },
    tooling: (i) => `Araçlar: ${i.strict} TypeScript strict · ${i.lint} linter · ${i.format} formatter · ${i.hooks} commit öncesi kontrol · ${i.ci} CI'da tip kontrolü`,
    comparedWith: "Karşılaştırılan uygulamalar",
    footer: (url) => `[frontend-scorecard](${url}) ile oluşturuldu. Tüm formüller [SCORING.md](${url}/blob/main/SCORING.md) dosyasında açıklanıyor.`,
  },

  pdf: {
    title: "Frontend Karnesi",
    meta: (stack, files, kloc, date) => `${stack}  ·  ${int(files)} kaynak dosya  ·  ${kloc} bin satır kod  ·  ${date}`,
    outOf100: "100 üzerinden",
    gradeBadge: (g) => `Not: ${g}`,
    topAverage: "En iyi 5 açık kaynak uygulamanın ortalaması: ",
    smallProject: "Bu proje çok küçük, bu yüzden skor daha az güvenilir.",
    you: "sen",
    glanceTitle: "Bir bakışta",
    glanceText: "Her köşe, kod kalitesinin bir alanı. Mor şeklin bir köşeye ne kadar yaklaşırsa o kadar iyi. Kesikli çizgi, en iyi 5 uygulamanın ortalaması.",
    radarValues: (you, top) => `Sen ${you} · En iyiler ${top}`,
    legendYou: "Senin projen",
    legendTop: "En iyi 5 uygulama (ortalama)",
    aboutTitle: "Bu rapor nedir?",
    about: (count, names) =>
      `Kodunu, en iyi ${count} açık kaynak frontend uygulamasıyla (${names}) 5 alanda karşılaştırır. Kodun kendi bilgisayarında okundu ve hiçbir şey yüklenmedi. 2. sayfa her skoru açıklıyor, 3. sayfa önce neyi düzeltmen gerektiğini gösteriyor.`,
    explainedTitle: "Skorların ne anlama geliyor",
    explainedText: "Her alan 0 ile 100 arasında puanlanır. 100, en iyi uygulamalar kadar iyi ya da daha iyi olduğun anlamına gelir. Her çubuktaki koyu işaret, en iyi uygulamaların ortalamasını gösterir.",
    ofTotal: (p) => `toplam skordaki payı %${p}`,
    youLabel: "Sen:",
    topLabel: "En iyiler:",
    fixTitle: "Önce neyi düzeltmelisin",
    fixText: "Skoruna ekleyeceği puana göre sıralandı. Hepsini yapman gerekmiyor, en üstten başla.",
    nothingToFix: "Düzeltilmesi gereken önemli bir şey yok. En iyi uygulamalarla aynı seviyedesin.",
    points: (n) => `+${n} puan`,
    startWith: "Buradan başla",
    howTitle: "Skor nasıl hesaplanıyor",
    how: (apps, repo) => [
      "Her alan, rakamların en iyi 5 uygulamanın tipik (medyan) rakamlarıyla karşılaştırılarak 0-100 arasında puanlanır. Onlarla aynı seviye 100 puandır.",
      "Toplam skor ağırlıklı ortalamadır: tip güvenliği %25, testler %25, bileşen boyutu %20, lint disiplini %15, araçlar %15.",
      "Skor sadece güvenilir şekilde ölçülebilen şeyleri sayar; tasarımı, ürün kalitesini ya da kullanım hissini değerlendirmez.",
      `En iyi 5 uygulama: ${apps}. Hepsi popüler, aktif ve iyi test edilmiş projeler.`,
      `Tüm formüller açık: ${repo} (SCORING.md).`,
    ],
    footer: (repo) => `frontend-scorecard ile oluşturuldu · npx frontend-scorecard · ${repo}`,
  },

  card: {
    title: "FRONTEND KARNESİ",
    outOf: "100 üzerinden",
    grade: (g) => `Not: ${g}`,
    topAverage: ["En iyi 5 açık kaynak", "uygulamanın ortalaması:"],
    footer: (count) => `en iyi ${count} açık kaynak frontend uygulamasıyla karşılaştırıldı`,
    summary: (files, kloc) => `${int(files)} dosya · ${kloc} bin satır`,
  },

  challenge: {
    header: "FRONTEND SKORU",
    persona: {
      typeSafety: "Tip Güvenliği Ustası",
      testing: "Test Şampiyonu",
      componentSize: "Bileşen Minimalisti",
      lintDiscipline: "Lint Mükemmeliyetçisi",
      tooling: "Araç Ustası",
    },
    personaRising: "Yükselen Rakip",
    rankLine: (top, count) => `Puanlanan ${count} popüler açık kaynak frontend projesi arasında ilk %${top}`,
    potential: (score, fixes) => `Hedef: ${score} / 100 · ${fixes} düzeltmeyle`,
    nothingLeft: "Düzeltilecek bir şey kalmadı",
    cta: "Sen kaç alırsın?",
    delta: (diff, from, to) => `${diff > 0 ? "+" : ""}${diff} son ölçümden beri (${from} → ${to})`,
    shareText: (p) =>
      [
        `Frontend skorum: ${p.score}/100${p.top !== null ? ` · puanlanan ${p.count} popüler açık kaynak frontend projesi arasında ilk %${p.top}` : " · en iyi 5 açık kaynak uygulamayla karşılaştırıldı"} #FrontendScorecard`,
        `${p.persona}.${p.quickWin ? ` En hızlı kazancım: ${p.quickWin.title} (+${p.quickWin.gain} puan). Hedefim: ${p.potential}/100.` : " Düzeltilecek bir şey kalmadı."}`,
        "",
        p.nominees.length ? `${p.nominees.join(" ")} sen kaç alırsın? Puanımı geçmek için 48 saatin var.` : "Sen kaç alırsın? Puanımı geçmek için 48 saatin var.",
        "npx frontend-scorecard --challenge",
      ].join("\n"),
    shareTitle: "Paylaşıma hazır metin:",
    shareX: "X'te paylaş:",
    shareLinkedIn: "LinkedIn'de paylaş:",
    attach: (file) => `Görseli kendin ekle: ${file}`,
    linkTip: "İpucu: linki gönderiye koyma (X ve LinkedIn linkli gönderileri daha az kişiye gösteriyor). GitHub linkini bir cevaba/yoruma ekle.",
  },

  ask: {
    question: "Paylaşmak için bir rapor ister misin?",
    pdf: "PDF rapor",
    card: "Görsel kart",
    both: "İkisi de",
    none: "Hayır, teşekkürler",
  },

  cli: {
    help: (langs) => `
  frontend-scorecard  Frontend kodun, en iyi açık kaynak uygulamaların yanında nerede duruyor?

  Kullanım
    npx frontend-scorecard [proje] [seçenekler]

    proje              bir klasör (varsayılan: bulunduğun klasör)
                       ya da bir GitHub reposu: https://github.com/sahip/repo, sahip/repo

  Seçenekler
    --pdf              paylaşılabilir bir PDF rapor da kaydet
    --card             sosyal medya için bir görsel kart (PNG) da kaydet
    --challenge [@a,@b,@c]
                       rekabetçi kart + paylaşıma hazır metin; en fazla 3 kişiyi aday göster
    --hide-name        challenge kartında proje adını gösterme (iş projeleri için)
    -l, --lang <kod>   rapor dili: ${langs} (varsayılan: en)
    -o, --out <klasör> raporların kaydedileceği yer
                       (varsayılan: <proje>/docs/frontend-scorecard, GitHub için ./scorecards/<repo>)
    --json             sonucu scriptler için JSON olarak yazdır, dosya kaydetme
    --fail-under <n|A-F>   CI için: skor n'in (veya notun) altındaysa çıkış kodu 1 ile çık

  Diğer seçenekler
    --app <klasör>     monorepoda puanlanacak uygulamayı seç, örneğin apps/web
    --no-animation     sonucu hemen göster (CI'da otomatik)
    --force            React ya da Next.js uygulaması bulunamasa da klasörü puanla
    -v, --version      sürümü göster
    -h, --help         bu yardımı göster

  Örnekler
    npx frontend-scorecard
    npx frontend-scorecard --pdf --lang tr
    npx frontend-scorecard --card
    npx frontend-scorecard --challenge @ali,@ayse,@mehmet --hide-name --lang tr
    npx frontend-scorecard apps/web
    npx frontend-scorecard https://github.com/calcom/cal.com
    npx frontend-scorecard calcom/cal.com --app apps/web --pdf
    npx frontend-scorecard --fail-under 70
    npx frontend-scorecard --json --fail-under B

  Kodun bilgisayarından çıkmaz. GitHub repoları indirilir, bilgisayarında puanlanır ve silinir.
`,
    notReact: (dir) => [
      `${dir} içinde React ya da Next.js projesi bulunamadı.`,
      "Komutu uygulamanın klasöründe çalıştır (monorepoda örneğin apps/web) ya da bir GitHub reposu puanla: npx frontend-scorecard sahip/repo",
      "v1 React ve Next.js uygulamalarını destekliyor. Bu klasörü yine de puanlamak için --force kullan.",
    ],
    noSource: (dir) => `${dir} içinde kaynak dosya bulunamadı.`,
    invalidTarget: (input) => [
      `"${input}" bir klasör ya da GitHub reposu değil.`,
      "Bir klasör (apps/web), bir GitHub linki (https://github.com/sahip/repo) ya da sahip/repo yaz.",
    ],
    badLang: (input, langs) => `Bilinmeyen dil "${input}". Kullanılabilenler: ${langs}.`,
    badFailUnder: (input) => `Geçersiz --fail-under değeri "${input}". 0 ile 100 arasında bir sayı ya da A-F arası bir not kullan.`,
    belowThreshold: (score, required, gradeNow, gradeNeeded) => `Skor ${Math.round(score)}, gereken ${num(required)} değerinin altında (not ${gradeNow}, gereken ${gradeNeeded}).`,
    saved: "Kaydedildi:",
    tipExtras: "İpucu: paylaşılabilir bir rapor için --pdf, görsel kart için --card ekle.",
    otherApps: (apps) => `Bu repodaki diğer uygulamalar: ${apps}. Birini puanlamak için --app <klasör> kullan.`,
    github: {
      notFound: (repo) => [`${repo} GitHub'da bulunamadı.`, "Adı kontrol et. Gizli bir repoysa git'in ona erişebildiğinden emin ol (git clone çalışıyor mu?)."],
      noApp: (repo) => [`${repo} içinde React ya da Next.js uygulaması bulunamadı.`, "Uygulama bir alt klasördeyse onu belirt: --app apps/web"],
      appNotFound: (app, repo) => `${repo} içinde "${app}" diye bir klasör yok.`,
      tooBig: (repo) => [`${repo} indirmek için çok büyük (100.000 dosyadan ya da 300 MB'tan fazla).`, "Repoyu kendin klonla ve frontend-scorecard'ı uygulama klasöründe çalıştır."],
      failed: (repo, reason) => `${repo} indirilemedi: ${reason}`,
    },
  },
};
