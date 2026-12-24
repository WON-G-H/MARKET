/* Quant observations from user-supplied reports. See data/quant/observations.json. */
window.MARKET_LEDGER=window.MARKET_LEDGER||{};
window.MARKET_LEDGER.quant={
  "schemaVersion": 1,
  "updatedAt": "2026-12-24",
  "seriesId": "shinhan-korea-sector-valuation-chartbook",
  "title": "섹터 밸류에이션 Z-Score",
  "sectors": [
    {
      "id": "energy",
      "label": "에너지"
    },
    {
      "id": "materials",
      "label": "소재"
    },
    {
      "id": "industrials",
      "label": "산업재"
    },
    {
      "id": "consumer-discretionary",
      "label": "경기소비재"
    },
    {
      "id": "consumer-staples",
      "label": "필수소비재"
    },
    {
      "id": "healthcare",
      "label": "건강관리"
    },
    {
      "id": "financials",
      "label": "금융"
    },
    {
      "id": "it",
      "label": "IT"
    },
    {
      "id": "communication",
      "label": "커뮤니케이션"
    },
    {
      "id": "utilities",
      "label": "유틸리티"
    }
  ],
  "methodology": {
    "unit": "σ",
    "quality": "차트 판독값 · 소수 첫째 자리",
    "dateBasis": "보고서 발행일 기준. 차트의 별도 관측일은 미표기.",
    "reference": "제공 보고서의 기준 평균. 산출 기간·모집단은 도표에 미표기.",
    "note": "양수는 기준 평균보다 높은 배수, 음수는 낮은 배수입니다. 수익률이나 매수·매도 신호가 아닙니다. 값과 변화량은 원도표 판독에 따른 근사치입니다.",
    "comparison": "동일 출처·섹터·도표의 비교입니다. 원자료의 기준 기간 재산출 여부는 확인되지 않아 변화의 해석에 유의합니다."
  },
  "snapshots": [
    {
      "id": "shinhan-sector-z-2026-11-13",
      "publishedAt": "2026-11-13",
      "observedAt": null,
      "title": "신한 Weekly Insight · Chartbook 국내 주식시장",
      "publisher": "신한투자증권 / 에프앤가이드",
      "page": 19,
      "sha256": "a2d1b31a9ce41e99de31a1ff972f27601d4b96ce035777a2a0e7e692c3324a6a",
      "method": "vector-chart-reading",
      "precision": 1,
      "dateBasis": "보고서 발행일 · 차트의 별도 관측일 미표기",
      "lookback": null,
      "values": {
        "per": {
          "energy": -0.7,
          "materials": 0.4,
          "industrials": -0.3,
          "consumer-discretionary": -0.7,
          "consumer-staples": -0.9,
          "healthcare": -1.8,
          "financials": 0.6,
          "it": -1.6,
          "communication": -0.9,
          "utilities": 0.0
        },
        "pbr": {
          "energy": -0.7,
          "materials": -1.3,
          "industrials": 0.2,
          "consumer-discretionary": -1.3,
          "consumer-staples": -0.2,
          "healthcare": -1.3,
          "financials": 0.5,
          "it": -0.4,
          "communication": -1.1,
          "utilities": 0.2
        }
      },
      "sourceFile": "bbs_1794556283061.pdf",
      "sourceImage": "data/quant/sources/2026-11-13-p19.png",
      "sourceUrl": "",
      "reviewedAt": "2026-11-29",
      "seriesId": "shinhan-korea-sector-valuation-chartbook"
    },
    {
      "id": "shinhan-sector-z-2026-11-20",
      "publishedAt": "2026-11-20",
      "observedAt": null,
      "title": "신한 Weekly Insight · Chartbook 국내 주식시장",
      "publisher": "신한투자증권 / 에프앤가이드",
      "page": 19,
      "sha256": "bc70328ada9c9de190cf7f6a5c423773703f309321ccfef44e19c5c8f735bc7e",
      "method": "vector-chart-reading",
      "precision": 1,
      "dateBasis": "보고서 발행일 · 차트의 별도 관측일 미표기",
      "lookback": null,
      "values": {
        "per": {
          "energy": -0.7,
          "materials": 0.3,
          "industrials": -0.4,
          "consumer-discretionary": -0.7,
          "consumer-staples": -0.6,
          "healthcare": -1.8,
          "financials": 0.7,
          "it": -1.8,
          "communication": -0.9,
          "utilities": 0.0
        },
        "pbr": {
          "energy": -1.0,
          "materials": -1.5,
          "industrials": 0.2,
          "consumer-discretionary": -1.2,
          "consumer-staples": 0.1,
          "healthcare": -1.3,
          "financials": 0.7,
          "it": -0.7,
          "communication": -1.1,
          "utilities": -0.2
        }
      },
      "sourceFile": "bbs_1795161053741.pdf",
      "sourceImage": "data/quant/sources/2026-11-20-p19.png",
      "sourceUrl": "",
      "reviewedAt": "2026-11-29",
      "seriesId": "shinhan-korea-sector-valuation-chartbook"
    },
    {
      "id": "shinhan-sector-z-2026-12-04",
      "publishedAt": "2026-12-04",
      "observedAt": null,
      "title": "신한 Weekly Insight · Chartbook 국내 주식시장",
      "publisher": "신한투자증권 / 에프앤가이드",
      "page": 19,
      "sha256": "29c8b935863d20b383d0d9978439a8fd7df04391af357b381b15a2a179c273ad",
      "method": "vector-chart-reading",
      "precision": 1,
      "dateBasis": "보고서 발행일 · 차트의 별도 관측일 미표기",
      "lookback": null,
      "values": {
        "per": {
          "energy": -0.7,
          "materials": 0.4,
          "industrials": 0.1,
          "consumer-discretionary": -0.6,
          "consumer-staples": -0.9,
          "healthcare": -1.6,
          "financials": 1.0,
          "it": -1.6,
          "communication": -1.0,
          "utilities": 0.0
        },
        "pbr": {
          "energy": -0.8,
          "materials": -1.2,
          "industrials": 0.6,
          "consumer-discretionary": -1.0,
          "consumer-staples": 0.0,
          "healthcare": -1.3,
          "financials": 0.8,
          "it": -0.5,
          "communication": -1.1,
          "utilities": 0.0
        }
      },
      "sourceFile": "bbs_1796369893500.pdf",
      "sourceImage": "data/quant/sources/2026-12-04-p19.png",
      "sourceUrl": "",
      "reviewedAt": "2026-12-06",
      "seriesId": "shinhan-korea-sector-valuation-chartbook"
    },
    {
      "id": "shinhan-sector-z-2026-12-11",
      "publishedAt": "2026-12-11",
      "observedAt": null,
      "title": "신한 Weekly Insight · Chartbook 국내 주식시장",
      "publisher": "신한투자증권 / 에프앤가이드",
      "page": 19,
      "sha256": "1c1c218b94ded99187407d97684b401b5e90748c26c705bc37373b29cd5b619f",
      "method": "vector-chart-reading",
      "precision": 1,
      "dateBasis": "보고서 발행일 · 차트의 별도 관측일 미표기",
      "lookback": null,
      "values": {
        "per": {
          "energy": -0.7,
          "materials": 0.6,
          "industrials": 0.1,
          "consumer-discretionary": -0.6,
          "consumer-staples": -0.7,
          "healthcare": -1.5,
          "financials": 1.2,
          "it": -1.6,
          "communication": -1.0,
          "utilities": 0.0
        },
        "pbr": {
          "energy": -0.7,
          "materials": -1.0,
          "industrials": 0.5,
          "consumer-discretionary": -1.0,
          "consumer-staples": 0.2,
          "healthcare": -1.2,
          "financials": 0.9,
          "it": -0.7,
          "communication": -1.1,
          "utilities": 0.1
        }
      },
      "sourceFile": "bbs_1796974245110.pdf",
      "sourceImage": "data/quant/sources/2026-12-11-p19.png",
      "sourceUrl": "",
      "reviewedAt": "2026-12-12",
      "seriesId": "shinhan-korea-sector-valuation-chartbook"
    },
    {
      "id": "shinhan-sector-z-2026-12-18",
      "publishedAt": "2026-12-18",
      "observedAt": null,
      "title": "신한 Weekly Insight · Chartbook 국내 주식시장",
      "publisher": "신한투자증권 / 에프앤가이드",
      "page": 19,
      "sha256": "14265ea69df9fea67605ba220e0ca899789cce9680c5e58f6e8c2c728ba437d8",
      "method": "vector-chart-reading",
      "precision": 1,
      "dateBasis": "보고서 발행일 · 차트의 별도 관측일 미표기",
      "lookback": null,
      "values": {
        "per": {
          "energy": -0.8,
          "materials": 0.7,
          "industrials": -0.1,
          "consumer-discretionary": -0.6,
          "consumer-staples": -1.1,
          "healthcare": -1.5,
          "financials": 0.8,
          "it": -1.7,
          "communication": -1.1,
          "utilities": 0.1
        },
        "pbr": {
          "energy": -1.0,
          "materials": -1.0,
          "industrials": 0.4,
          "consumer-discretionary": -1.0,
          "consumer-staples": -0.3,
          "healthcare": -1.3,
          "financials": 0.4,
          "it": -0.8,
          "communication": -1.2,
          "utilities": 0.1
        }
      },
      "sourceFile": "bbs_1797578964594.pdf",
      "sourceImage": "data/quant/sources/2026-12-18-p19.png",
      "sourceUrl": "",
      "reviewedAt": "2026-12-18",
      "seriesId": "shinhan-korea-sector-valuation-chartbook"
    },
    {
      "id": "shinhan-sector-z-2026-12-24",
      "publishedAt": "2026-12-24",
      "observedAt": null,
      "title": "신한 Weekly Insight · Chartbook 국내 주식시장",
      "publisher": "신한투자증권 / 에프앤가이드",
      "page": 19,
      "sha256": "c611776121f47c69718473b16ad6c42fa303ad33f818dd444d1c339d600dc31f",
      "method": "vector-chart-reading",
      "precision": 1,
      "dateBasis": "보고서 발행일 · 차트의 별도 관측일 미표기",
      "lookback": null,
      "values": {
        "per": {
          "energy": -0.8,
          "materials": 0.8,
          "industrials": 0.2,
          "consumer-discretionary": -0.3,
          "consumer-staples": -1.0,
          "healthcare": -1.4,
          "financials": 1.0,
          "it": -1.7,
          "communication": -1.0,
          "utilities": 0.1
        },
        "pbr": {
          "energy": -1.1,
          "materials": -0.9,
          "industrials": 0.6,
          "consumer-discretionary": -0.7,
          "consumer-staples": -0.1,
          "healthcare": -1.2,
          "financials": 0.7,
          "it": -0.8,
          "communication": -1.1,
          "utilities": 0.1
        }
      },
      "sourceFile": "bbs_1798097220486.pdf",
      "sourceImage": "data/quant/sources/2026-12-24-p19.png",
      "sourceUrl": "",
      "reviewedAt": "2026-12-24",
      "seriesId": "shinhan-korea-sector-valuation-chartbook"
    }
  ]
};
