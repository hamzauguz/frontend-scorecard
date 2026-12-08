"""Maintainer-only: writes the README banners, one per README language, to .github/assets/banner-<lang>.svg.

    python3 scripts/banners.py

The banner uses system fonts (it is shown as an <img> on GitHub), so CJK text renders with the viewer's fonts.
"""
import math
from html import escape

FONT = "-apple-system, 'Segoe UI', 'Hiragino Sans', 'PingFang SC', 'Noto Sans CJK SC', 'Malgun Gothic', Helvetica, Arial, sans-serif"

# tagline line 1, tagline line 2, sub line, five area labels
TEXT = {
    "en": ("See how your frontend stacks up", "against the best open-source apps.", "React · Next.js · offline · no API key · PDF report",
           ["Type safety", "Testing", "Component size", "Lint discipline", "Tooling"]),
    "tr": ("Frontend kodun, en iyi açık kaynak", "uygulamaların yanında nerede duruyor?", "React · Next.js · çevrimdışı · API anahtarı yok · PDF rapor",
           ["Tip güvenliği", "Testler", "Bileşen boyutu", "Lint disiplini", "Araçlar"]),
    "de": ("Wie schlägt sich dein Frontend gegen", "die besten Open-Source-Apps?", "React · Next.js · offline · kein API-Key · PDF-Bericht",
           ["Typsicherheit", "Tests", "Komponentengröße", "Lint-Disziplin", "Tooling"]),
    "es": ("Compara tu frontend con las mejores", "apps de código abierto.", "React · Next.js · sin conexión · sin API key · informe PDF",
           ["Seguridad de tipos", "Tests", "Tamaño de componentes", "Disciplina de lint", "Herramientas"]),
    "pt-BR": ("Veja como seu frontend se compara", "aos melhores apps open source.", "React · Next.js · offline · sem API key · relatório PDF",
              ["Segurança de tipos", "Testes", "Tamanho dos componentes", "Disciplina de lint", "Ferramentas"]),
    "fr": ("Compare ton frontend aux meilleures", "apps open source.", "React · Next.js · hors ligne · sans clé API · rapport PDF",
           ["Sûreté des types", "Tests", "Taille des composants", "Discipline lint", "Outillage"]),
    "zh-CN": ("看看你的前端代码", "和最优秀的开源应用相比如何。", "React · Next.js · 离线运行 · 无需 API 密钥 · PDF 报告",
              ["类型安全", "测试", "组件大小", "Lint 规范", "工具链"]),
    "ja": ("あなたのフロントエンドを", "最高のオープンソースアプリと比較。", "React · Next.js · オフライン · API キー不要 · PDF レポート",
           ["型安全性", "テスト", "コンポーネントの大きさ", "Lint の規律", "ツール"]),
    "ko": ("내 프론트엔드가 최고의 오픈소스", "앱들과 비교해 어느 수준인지 확인하세요.", "React · Next.js · 오프라인 · API 키 불필요 · PDF 리포트",
           ["타입 안전성", "테스트", "컴포넌트 크기", "Lint 규율", "도구"]),
}


def ring(cx, cy, r, val, color):
    a = math.radians(val / 100 * 360 - 90)
    x2, y2 = cx + r * math.cos(a), cy + r * math.sin(a)
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#1E293B" stroke-width="14"/>\n'
            f'  <path d="M {cx} {cy - r} A {r} {r} 0 {1 if val > 50 else 0} 1 {x2:.1f} {y2:.1f}" fill="none" stroke="{color}" stroke-width="14" stroke-linecap="round"/>')


def banner(lang):
    tag1, tag2, sub, labels = TEXT[lang]
    values = [(84, "#4ADE80"), (62, "#FBBF24"), (92, "#4ADE80"), (100, "#4ADE80"), (75, "#22D3EE")]
    rows = ""
    for i, (label, (v, c)) in enumerate(zip(labels, values)):
        y = 92 + i * 36
        rows += (f'  <text x="870" y="{y}" font-size="14" fill="#CBD5E1">{escape(label)}</text>\n'
                 f'  <rect x="870" y="{y + 7}" width="270" height="8" rx="4" fill="#1E293B"/>\n'
                 f'  <rect x="870" y="{y + 7}" width="{270 * v / 100:.0f}" height="8" rx="4" fill="{c}"/>\n')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300" font-family="{FONT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0F172A"/><stop offset="1" stop-color="#1E1B4B"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="300" rx="20" fill="url(#bg)"/>
  <text x="60" y="78" font-size="15" font-weight="700" letter-spacing="3" fill="#818CF8">NPX FRONTEND-SCORECARD</text>
  <text x="60" y="136" font-size="52" font-weight="800" fill="#FFFFFF">frontend-scorecard</text>
  <text x="60" y="182" font-size="22" fill="#E2E8F0">{escape(tag1)}</text>
  <text x="60" y="212" font-size="22" fill="#E2E8F0">{escape(tag2)}</text>
  <text x="60" y="252" font-size="16" fill="#94A3B8">{escape(sub)}</text>
  {ring(745, 150, 62, 78, "#818CF8")}
  <text x="745" y="166" font-size="44" font-weight="800" fill="#FFFFFF" text-anchor="middle">78</text>
  <text x="745" y="240" font-size="14" fill="#94A3B8" text-anchor="middle">/ 100</text>
{rows}</svg>
'''


for lang in TEXT:
    with open(f".github/assets/banner-{lang}.svg", "w") as f:
        f.write(banner(lang))
    print("✓", lang)
