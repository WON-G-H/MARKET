window.MARKET_LEDGER = window.MARKET_LEDGER || {};
window.MARKET_LEDGER.quantSectorFactors = {
  "schemaVersion": 1,
  "seriesId": "shinhan-wi26-tactical-36m",
  "updatedAt": "2026-12-02",
  "methodology": {
    "universe": "국내 WI26 업종 · 제공 Tactical Insight 표",
    "perLookbackMonths": 36,
    "epsDefinition": "12개월 선행 EPS 3개월 로그변화(%)",
    "accelerationDefinition": "EPS 변화의 가속도 · 로그 기준, 단순 EPS 성장률과 구분",
    "revisionDefinition": "2027F 리비전 3개월 변화율(%)",
    "flowDefinition": "최근20거래일 순매수 / 시가총액(%)",
    "note": "보고서17쪽의 명시 수치표다. 기존10개 대분류 Chartbook과 분류·기준이 달라 독립 계열로 기록한다. PBR는 제공되지 않았다. 음수 PER Z는 해당 기준 대비 낮은 배수이며 미래 수익률이나 이익 안정성을 보장하지 않는다."
  },
  "snapshots": [
    {
      "id": "shinhan-tactical-wi26-2026-12-02",
      "publishedAt": "2026-12-02",
      "observedAt": null,
      "dateBasis": "17쪽에 별도 관측일 미기재. 보고서 앞부분 일부 도표는11/27 기준이나 이를17쪽의 기준일로 확정하지 않음. 화면은 발행일 기준.",
      "title": "Tactical Insight 26-12 · 디레이팅 이후의 기회",
      "publisher": "신한투자증권 이정빈",
      "sourceFile": "bbs_1796164712098.pdf",
      "sourcePath": "C:\\Users\\홍원기\\Downloads\\Telegram Desktop\\bbs_1796164712098.pdf",
      "sha256": "586dd4914cef0428f76fa5ef2a45d19fa5473b13b4ea30a768953220a7a8692a",
      "sourceImage": "data/quant/sources/2026-12-02-tactical-p17.png",
      "page": 17,
      "precision": "명시 수치표 · 표의 소수 정밀도 유지",
      "ordering": "보고서의 종합 스코어 순. 스코어 자체는 제공되지 않아 복원하지 않음.",
      "rows": [
        {
          "id": "sector-1",
          "label": "에너지",
          "classification": "상향가속",
          "eps3mLog": 26.9,
          "accelerationLog": 22.2,
          "revision27": 28.5,
          "perZ": -2.6,
          "foreign20d": -0.03,
          "institution20d": -0.11
        },
        {
          "id": "sector-2",
          "label": "건설,건축관련",
          "classification": "상향가속",
          "eps3mLog": 8.2,
          "accelerationLog": 0.2,
          "revision27": 14.9,
          "perZ": -0.2,
          "foreign20d": -0.21,
          "institution20d": 0.22
        },
        {
          "id": "sector-3",
          "label": "반도체",
          "classification": "상향감속",
          "eps3mLog": 18.0,
          "accelerationLog": -0.2,
          "revision27": 14.7,
          "perZ": -2.9,
          "foreign20d": -0.55,
          "institution20d": 0.06
        },
        {
          "id": "sector-4",
          "label": "기계",
          "classification": "상향감속",
          "eps3mLog": 2.1,
          "accelerationLog": -1.9,
          "revision27": -3.0,
          "perZ": -0.2,
          "foreign20d": -0.09,
          "institution20d": 0.3
        },
        {
          "id": "sector-5",
          "label": "조선",
          "classification": "하향·PER하락",
          "eps3mLog": -5.5,
          "accelerationLog": 2.1,
          "revision27": -5.4,
          "perZ": -3.2,
          "foreign20d": 0.06,
          "institution20d": 0.1
        },
        {
          "id": "sector-6",
          "label": "운송",
          "classification": "상향감속",
          "eps3mLog": 7.4,
          "accelerationLog": -11.1,
          "revision27": 12.7,
          "perZ": 0.1,
          "foreign20d": 0.38,
          "institution20d": 0.58
        },
        {
          "id": "sector-7",
          "label": "통신서비스",
          "classification": "상향가속",
          "eps3mLog": 2.1,
          "accelerationLog": 0.2,
          "revision27": 0.3,
          "perZ": -0.7,
          "foreign20d": -0.44,
          "institution20d": 0.62
        },
        {
          "id": "sector-8",
          "label": "IT하드웨어",
          "classification": "상향감속",
          "eps3mLog": 13.6,
          "accelerationLog": -5.1,
          "revision27": 6.9,
          "perZ": -0.3,
          "foreign20d": -1.12,
          "institution20d": -0.17
        },
        {
          "id": "sector-9",
          "label": "상사,자본재",
          "classification": "상향가속",
          "eps3mLog": 0.1,
          "accelerationLog": 1.9,
          "revision27": -3.8,
          "perZ": 0.1,
          "foreign20d": -0.18,
          "institution20d": 0.21
        },
        {
          "id": "sector-10",
          "label": "소매(유통)",
          "classification": "상향감속",
          "eps3mLog": 0.1,
          "accelerationLog": -2.7,
          "revision27": -5.9,
          "perZ": -2.0,
          "foreign20d": -0.78,
          "institution20d": 0.99
        },
        {
          "id": "sector-11",
          "label": "소프트웨어",
          "classification": "하향·PER 하락",
          "eps3mLog": -12.7,
          "accelerationLog": -2.7,
          "revision27": -7.6,
          "perZ": -1.6,
          "foreign20d": 0.03,
          "institution20d": 0.39
        },
        {
          "id": "sector-12",
          "label": "보험",
          "classification": "하향·PER 하락",
          "eps3mLog": -8.3,
          "accelerationLog": -1.3,
          "revision27": -3.0,
          "perZ": 0.1,
          "foreign20d": -0.12,
          "institution20d": 0.15
        },
        {
          "id": "sector-13",
          "label": "은행",
          "classification": "하향·PER 하락",
          "eps3mLog": -0.4,
          "accelerationLog": 0.3,
          "revision27": -2.0,
          "perZ": 0.5,
          "foreign20d": -0.23,
          "institution20d": 0.29
        },
        {
          "id": "sector-14",
          "label": "건강관리",
          "classification": "하향·PER 하락",
          "eps3mLog": -9.0,
          "accelerationLog": -11.2,
          "revision27": -4.0,
          "perZ": -1.8,
          "foreign20d": -0.13,
          "institution20d": 0.78
        },
        {
          "id": "sector-15",
          "label": "미디어,교육",
          "classification": "하향·PER 상승",
          "eps3mLog": -2.5,
          "accelerationLog": -3.2,
          "revision27": -5.6,
          "perZ": -0.9,
          "foreign20d": -0.19,
          "institution20d": 1.23
        },
        {
          "id": "sector-16",
          "label": "철강",
          "classification": "하향·PER 하락",
          "eps3mLog": -1.0,
          "accelerationLog": -13.3,
          "revision27": -12.8,
          "perZ": -1.3,
          "foreign20d": -0.1,
          "institution20d": 0.2
        },
        {
          "id": "sector-17",
          "label": "필수소비재",
          "classification": "하향·PER 하락",
          "eps3mLog": -5.7,
          "accelerationLog": 0.3,
          "revision27": -2.1,
          "perZ": -0.1,
          "foreign20d": -0.49,
          "institution20d": 0.3
        },
        {
          "id": "sector-18",
          "label": "IT가전",
          "classification": "하향·PER 하락",
          "eps3mLog": -1.2,
          "accelerationLog": -24.6,
          "revision27": -15.6,
          "perZ": -0.4,
          "foreign20d": -0.22,
          "institution20d": 0.5
        },
        {
          "id": "sector-19",
          "label": "화학",
          "classification": "하향·PER 하락",
          "eps3mLog": -9.7,
          "accelerationLog": -19.4,
          "revision27": -16.5,
          "perZ": -0.7,
          "foreign20d": -0.21,
          "institution20d": 0.47
        },
        {
          "id": "sector-20",
          "label": "화장품,의류,완구",
          "classification": "하향·PER 하락",
          "eps3mLog": -29.7,
          "accelerationLog": 14.9,
          "revision27": -5.8,
          "perZ": -0.3,
          "foreign20d": -0.5,
          "institution20d": 0.47
        },
        {
          "id": "sector-21",
          "label": "디스플레이",
          "classification": "하향·PER 하락",
          "eps3mLog": -24.5,
          "accelerationLog": 24.4,
          "revision27": -34.9,
          "perZ": -0.8,
          "foreign20d": -0.5,
          "institution20d": 0.17
        },
        {
          "id": "sector-22",
          "label": "자동차",
          "classification": "하향·PER 하락",
          "eps3mLog": -12.3,
          "accelerationLog": -4.0,
          "revision27": -17.9,
          "perZ": 0.4,
          "foreign20d": -0.21,
          "institution20d": 0.43
        },
        {
          "id": "sector-23",
          "label": "비철,목재등",
          "classification": "하향·PER 하락",
          "eps3mLog": -21.2,
          "accelerationLog": -13.6,
          "revision27": -20.9,
          "perZ": -0.4,
          "foreign20d": -0.19,
          "institution20d": 0.13
        },
        {
          "id": "sector-24",
          "label": "증권",
          "classification": "하향·PER 상승",
          "eps3mLog": -20.2,
          "accelerationLog": -6.8,
          "revision27": -13.5,
          "perZ": -0.5,
          "foreign20d": -0.46,
          "institution20d": 0.46
        },
        {
          "id": "sector-25",
          "label": "호텔,레저서비스",
          "classification": "하향·PER 하락",
          "eps3mLog": -64.8,
          "accelerationLog": -57.3,
          "revision27": -7.4,
          "perZ": -1.3,
          "foreign20d": -0.33,
          "institution20d": 0.51
        },
        {
          "id": "sector-26",
          "label": "유틸리티",
          "classification": "하향·PER 상승",
          "eps3mLog": -36.8,
          "accelerationLog": -29.5,
          "revision27": -37.0,
          "perZ": 1.2,
          "foreign20d": -0.2,
          "institution20d": 0.26
        }
      ]
    }
  ]
};
