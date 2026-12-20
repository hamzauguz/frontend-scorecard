<p align="center">
  <img src=".github/assets/banner-tr.svg" alt="frontend-scorecard: Frontend kodun, en iyi açık kaynak uygulamaların yanında nerede duruyor?" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/lisans-MIT-4F46E5" alt="Lisans: MIT"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-4F46E5" alt="Node 20 ve üstü">
  <img src="https://img.shields.io/badge/React%20%2B%20Next.js-destekleniyor-4F46E5" alt="React ve Next.js destekleniyor">
  <img src="https://img.shields.io/badge/%C3%A7evrimd%C4%B1%C5%9F%C4%B1-kodun%20makinende%20kal%C4%B1r-16A34A" alt="Çevrimdışı: kodun makinende kalır">
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Türkçe</b> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.fr.md">Français</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  React ya da Next.js projeni <b>en iyi yazılmış 5 açık kaynak frontend uygulamasıyla</b> karşılaştırır.<br>
  100 üzerinden bir skor ve skorunu en çok yükseltecek <b>5 düzeltme</b> verir. 50 uyarı değil, sadece önemli olanlar.
</p>

<br>

## Hızlı başlangıç

Projenin klasöründe tek komut, kurulum yok:

```bash
npx frontend-scorecard --lang tr
```

Ya da herhangi bir GitHub reposunu puanla:

```bash
npx frontend-scorecard calcom/cal.com --lang tr
```

<p align="center">
  <img src=".github/assets/terminal-tr.svg" alt="frontend-scorecard terminal çıktısı: 70/100, Not B, alan skorları ve öncelikli 3 düzeltme" width="760">
</p>

<sub>Örnek çıktı: açık kaynak bir Next.js SaaS başlangıç projesinin üzerine kurulmuş demo uygulama.</sub>

## Neden frontend-scorecard?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏆 En iyilerle kıyaslar</h3>
      Kodunu soyut kurallarla değil; Cal.com, Twenty, Excalidraw gibi <b>gerçek ve iyi yazılmış uygulamalarla</b> karşılaştırır. "İyi" ne demek, rakamlarla görürsün.
    </td>
    <td width="50%" valign="top">
      <h3>🎯 Sadece önemli olanı söyler</h3>
      Yüzlerce uyarı yerine skoruna <b>en çok puan katacak 5 düzeltmeyi</b>, nereden başlayacağınla birlikte gösterir.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔒 Kodun makinende kalır</h3>
      Tamamen çevrimdışı çalışır. Yapay zekâ, hesap ya da API anahtarı gerekmez; <b>hiçbir şey yüklenmez</b>. Skor her seferinde aynı çıkar.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Paylaşılabilir karne</h3>
      <code>--pdf</code> ile kod bilmeyen birinin de anlayacağı <b>3 sayfalık sade bir rapor</b>, <code>--card</code> ile sosyal medyaya hazır bir <b>görsel kart</b> alırsın. 6 dilde.
    </td>
  </tr>
</table>

## Nasıl çalışır?

```mermaid
flowchart LR
    A["📁 Senin kodun"] --> B["🔍 Ölçüm<br/>any, testler, bileşen boyutu,<br/>lint, araçlar"]
    B --> C["⚖️ Karşılaştırma<br/>en iyi 5 uygulamanın<br/>tipik değerleriyle"]
    C --> D["📊 Skor<br/>0–100 ve not (A–F)"]
    D --> E["✅ 5 düzeltme<br/>en çok puan katandan başlayarak"]
```

En iyi 5 uygulama (toplam 1,26 milyon satır), **aynı ölçüm koduyla** önceden ölçülüp pakete eklendi. Sen çalıştırdığında sadece senin kodun okunur: analiz bir saniyeden kısa sürer ve terminalde her adım, bulduğu sonuçla birlikte tek tek gösterilir.

## Ne ölçülüyor?

| Alan | Ağırlık | Neye bakıyor |
|---|:---:|---|
| 🛡️ **Tip güvenliği** | %25 | `any` kullanımı, `@ts-ignore` yorumları, TypeScript strict modu |
| 🧪 **Testler** | %25 | Kaynak dosya başına test dosyası |
| 🧩 **Bileşen boyutu** | %20 | 300 satırı geçen bileşenler, tipik bileşen uzunluğu |
| 🧹 **Lint disiplini** | %15 | Satır içinde kapatılan lint kuralları (`eslint-disable`) |
| 🔧 **Araçlar** | %15 | Linter, formatter, commit öncesi kontrol, CI'da tip kontrolü |

Her alan, en iyi 5 uygulamanın tipik (medyan) değeriyle karşılaştırılır: onlarla aynı seviye **100 puan** demek. Tüm formüller [SCORING.md](SCORING.md) dosyasında açık.

## 📄 PDF karne ve 🖼️ görsel kart

Sonucu başkalarıyla paylaşmak için iki seçenek var. İkisi de ekleyerek ya da sonuçtan sonra gelen soruya cevap vererek alınabilir.

### PDF karne

Kod bilmeyen birinin de anlayacağı 3 sayfalık sade bir rapor: bir müşteriye, yöneticine ya da ekibine verebilirsin.

```bash
npx frontend-scorecard --pdf --lang tr
```

<p align="center">
  <img src=".github/assets/report-preview-tr.png" alt="3 sayfalık PDF karnenin önizlemesi" width="100%">
</p>

| Sayfa | İçerik |
|:---:|---|
| **1** | Skor, A–F not skalası ve en iyi uygulamalarla radar karşılaştırması |
| **2** | Her alanın sade bir dille anlatımı: senin rakamın ve en iyi uygulamaların rakamı yan yana |
| **3** | Önce neyi düzeltmen gerektiği, nereden başlayacağın ve skorun nasıl hesaplandığı |

### Görsel kart

LinkedIn, X ya da Slack'te paylaşmak için 1200×630 boyutunda bir PNG. Bu, sosyal medyanın önizlemede en iyi gösterdiği ölçü.

```bash
npx frontend-scorecard --card --lang tr
```

<p align="center">
  <img src=".github/assets/card-tr.png" alt="Görsel skor kartı: 70/100, Not B ve 5 alanın skorları" width="640">
</p>

## Kullanım

```bash
npx frontend-scorecard [proje] [seçenekler]
```

`proje` bir klasör (varsayılan: bulunduğun klasör) ya da bir GitHub reposu olabilir: `https://github.com/sahip/repo` veya kısaca `sahip/repo`. Kurulum gerekmez; `npx` aracı indirip çalıştırır.

Komutu çalıştırınca:

1. Her adım, bulduğu sonuçla birlikte terminalde tek tek gösterilir.
2. Skor, alan skorları ve öncelikli düzeltmeler çıkar.
3. Markdown rapor kaydedilir.
4. PDF ya da kart istemediysen tek bir soru gelir:

```
  Paylaşmak için bir rapor ister misin?  [1] PDF rapor  [2] Görsel kart  [3] İkisi de  [Enter] Hayır, teşekkürler
```

CI'da, `--json` ile ya da çıktı bir dosyaya yönlendirildiğinde hiçbir şey sorulmaz.

### Örnekler

**Kendi projeni puanla**

```bash
cd projem
npx frontend-scorecard
```
→ `docs/frontend-scorecard/scorecard.md`

**Türkçe ya da başka bir dilde rapor**

```bash
npx frontend-scorecard --lang tr     # en, tr, de, es, pt, fr
```

**PDF karne ve görsel kart**

```bash
npx frontend-scorecard --pdf --lang tr           # PDF karne
npx frontend-scorecard --card --lang tr          # görsel kart
npx frontend-scorecard --pdf --card --lang tr    # ikisi birden
```
→ `scorecard.pdf` ve `scorecard-card.png`, Markdown raporun yanında

**Başka bir klasör ya da monorepodaki bir uygulama**

```bash
npx frontend-scorecard ../baska-proje
npx frontend-scorecard apps/web
```

**Bir GitHub reposu**

```bash
npx frontend-scorecard https://github.com/calcom/cal.com                  # tam link
npx frontend-scorecard calcom/cal.com                                     # kısa yazım
npx frontend-scorecard https://github.com/calcom/cal.com/tree/main/apps/web  # belirli bir klasör
npx frontend-scorecard calcom/cal.com --app apps/web --pdf --lang tr      # klasör seçip PDF ile
```
→ bulunduğun yerde `scorecards/calcom-cal.com-apps-web/`

Repo geçici bir klasöre indirilir, bilgisayarında puanlanır ve silinir. Monorepolarda en büyük React/Next.js uygulaması otomatik seçilir; diğerleri sonuçta listelenir. Bilgisayarında `git` varsa senin GitHub girişin kullanılır, yani kendi gizli repolarını da puanlayabilirsin.

**Raporları başka bir klasöre kaydet**

```bash
npx frontend-scorecard -o raporlar/aralik --pdf
```

**CI ve scriptler**

```bash
npx frontend-scorecard --json > skor.json                  # tüm sonuç JSON olarak
npx frontend-scorecard --json | jq '.scorecard.overall'    # sadece toplam skor
npx frontend-scorecard --no-animation                      # adım adım gösterim olmadan
npx frontend-scorecard --fail-under 70                     # skor 70'in altındaysa çıkış kodu 1
npx frontend-scorecard --fail-under B                      # aynısı harf notuyla (A-F, büyük/küçük harf fark etmez)
```

`--json` hiçbir dosya kaydetmez ve hiçbir şey sormaz. CI ortamında animasyon ve soru zaten otomatik kapanır. `--fail-under` kullanıldığında rapor yine yazdırılır ve kaydedilir; `--json` ile stdout'taki JSON değişmez, hata satırı stderr'e yazılır. Çıkış kodları: `0` = geçti, `1` = skor sınırın altında, `2` = geçersiz seçenek veya başka hata.

**Dili kalıcı yap**

```bash
export FRONTEND_SCORECARD_LANG=tr   # .zshrc ya da .bashrc dosyana ekle
npx frontend-scorecard              # artık her zaman Türkçe
```

### Tüm seçenekler

| Seçenek | Ne yapar |
|---|---|
| `--pdf` | Paylaşılabilir bir PDF rapor da kaydeder |
| `--card` | Sosyal medya için bir görsel kart (PNG) da kaydeder |
| `-l, --lang <kod>` | Rapor dili: `en`, `tr`, `de`, `es`, `pt`, `fr` (varsayılan: `en`) |
| `-o, --out <klasör>` | Raporların kaydedileceği yer (varsayılan: projede `docs/frontend-scorecard/`, GitHub için `scorecards/<repo>/`) |
| `--json` | Sonucu scriptler için JSON olarak yazdırır, dosya kaydetmez |
| `--fail-under <n\|A-F>` | CI için: skor `n`'in (veya notun) altındaysa çıkış kodu 1 ile çıkar |
| `--app <klasör>` | Monorepoda puanlanacak uygulamayı seçer, örneğin `apps/web` |
| `--no-animation` | Adım adım gösterimi atlar, sonucu hemen verir (CI'da otomatik) |
| `--force` | React ya da Next.js uygulaması bulunamasa da klasörü puanlar |
| `-v, --version` | Sürümü gösterir |
| `-h, --help` | Yardımı gösterir (`--lang tr` ile Türkçe) |

Node.js 20 ve üstü gerekir.

## 🌍 Diller

| Dil | Kod | Rapor | README |
|---|:---:|:---:|:---:|
| 🇬🇧 English | `en` | ✅ | ✅ |
| 🇹🇷 Türkçe | `tr` | ✅ | ✅ |
| 🇩🇪 Deutsch | `de` | ✅ | ✅ |
| 🇪🇸 Español | `es` | ✅ | ✅ |
| 🇧🇷 Português | `pt` | ✅ | ✅ |
| 🇫🇷 Français | `fr` | ✅ | ✅ |
| 🇨🇳 简体中文 | | | ✅ |
| 🇯🇵 日本語 | | | ✅ |
| 🇰🇷 한국어 | | | ✅ |

"Rapor"; terminal çıktısı, yardım ekranı, Markdown rapor, PDF ve görsel kart demek. Kendi dilini eklemek ister misin? `src/i18n/` içine tek bir dosya ekle ve PR aç. TypeScript, hiçbir metnin çevrilmeden kalmadığını kontrol eder.

## Karşılaştırılan 5 uygulama

| | Uygulama | Ne yapıyor | ⭐ GitHub | Kendi skoru |
|:---:|---|---|---:|:---:|
| 🥇 | [**Formbricks**](https://github.com/formbricks/formbricks) | Anket platformu | 13 bin | **98** |
| 🥈 | [**Twenty**](https://github.com/twentyhq/twenty) | Açık kaynak CRM | 62 bin | **95** |
| 🥉 | [**Cal.com**](https://github.com/calcom/cal.com) | Randevu planlama | 50 bin | **89** |
| | [**OpenStatus**](https://github.com/openstatusHQ/openstatus) | Uptime izleme ve durum sayfaları | 9 bin | **78** |
| | [**Excalidraw**](https://github.com/excalidraw/excalidraw) | Ortak çalışmalı beyaz tahta | 135 bin | **72** |

Hiçbiri 100 almıyor, her birinin zayıf olduğu bir yer var. **Hedefin mükemmellik değil, bu uygulamaların seviyesi.**

<details>
<summary><b>Bu 5 uygulama nasıl seçildi?</b></summary>
<br>

Kriterler: bir **uygulama** olması (kütüphane ya da SDK değil), binlerce GitHub yıldızı, son 3 ayda aktif geliştirme, TypeScript `strict` modunun açık olması ve gerçek bir test altyapısı. 19 aday incelendi, 11'i ölçüldü. Sadece frontend klasörleri ölçülür.

İncelenip seçilmeyenler: dub ve Outline (strict mod kapalı), tldraw (uygulama değil SDK), Plane (çok az test), Umami (en yüksek `any` oranı). Bir uygulama önermek ister misin? Issue aç.

</details>

## Sık sorulan sorular

<details>
<summary><b>Kodum bir yere gönderiliyor mu?</b></summary>
<br>
Hayır. Araç tamamen senin bilgisayarında çalışır; kod, skor, proje adı: hiçbiri hiçbir yere gönderilmez. İnternete sadece bir GitHub reposu puanlarken, o repoyu indirmek için bağlanır. İndirilen kod puanlamadan sonra silinir.
</details>

<details>
<summary><b>Skorum düşük çıktı. Kodum kötü mü?</b></summary>
<br>
Şart değil. Skor sadece bir aracın güvenilir şekilde ölçebildiği şeylere bakar; tasarımı, ürün kalitesini ya da kullanıcı deneyimini değerlendirmez. Düşük skor "en iyi uygulamaların yaptığı bazı şeyleri henüz yapmıyorsun" demek. Listedeki ilk düzeltmeden başlamak genelde en hızlı yoldur.
</details>

<details>
<summary><b>Monorepo kullanıyorum, nasıl çalıştırırım?</b></summary>
<br>
Uygulamanın klasörünü ver: <code>npx frontend-scorecard apps/web</code>. GitHub reposunda <code>--app apps/web</code> kullan; vermezsen en büyük uygulama otomatik seçilir. Linter, formatter ve CI ayarları kök klasörde olsa da bulunur.
</details>

<details>
<summary><b>Vue, Svelte ya da Angular destekleniyor mu?</b></summary>
<br>
Şimdilik hayır: ilk sürüm React ve Next.js uygulamalarına odaklanıyor. Diğerleri planlanıyor.
</details>

<details>
<summary><b>Yapay zekâ kullanıyor mu?</b></summary>
<br>
Skor hesaplamasında hayır; aynı kod her zaman aynı skoru alır. İleride isteğe bağlı bir <code>--ai</code> seçeneği gelecek: kendi Claude Code ya da Codex CLI'ını kullanarak nitel bir inceleme ekleyecek.
</details>

## Katkı

frontend-scorecard açık kaynak ve katkılara çok açık. En çok yardım beklenen alanlar:

| | Alan | Örnekler |
|:---:|---|---|
| 🧩 | **Yeni frameworkler** | Vue, Svelte, Angular, Solid: tanıma, ölçümler ve 5 referans uygulama |
| 📄 | **Daha iyi PDF ve görsel kart** | Düzen, grafikler, okunabilirlik, yeni rapor bölümleri |
| 🌍 | **Çeviriler** | Yeni rapor dilleri, mevcut dillerde daha iyi ifadeler |
| 🎯 | **Skorun doğruluğu** | Açıkça fazla yüksek ya da düşük puan alan repolar |
| 🏆 | **Referans uygulamalar** | Karşılaştırma için daha iyi adaylar |

Başlamak için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bak (İngilizce): kurulumu, proje yapısını ve adım adım rehberleri (örneğin yeni bir dil ya da framework nasıl eklenir) anlatıyor. Lütfen nazik ol: [davranış kuralları](CODE_OF_CONDUCT.md).

```bash
npm install && npm run build && npm test
```

## Lisans

[MIT](LICENSE)
