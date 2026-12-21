window.MARKET_LEDGER = window.MARKET_LEDGER || {};
window.MARKET_LEDGER.quantCrowding = {
  "schemaVersion": 1,
  "updatedAt": "2026-12-21",
  "seriesId": "mirae-market-crowding",
  "title": "미래에셋 시장·업종 쏠림 모니터",
  "methodology": {
    "unit": "지표값 · 산식·표준화 여부 미확인",
    "note": "사용자 제공 미래에셋증권 전략/퀀트 유명간 텔레그램 게시물의 명시 수치다. 원보고서 단축 링크 접근 불가로 산식·산출 기간·부호의 경제적 의미는 확인하지 못했다. PER/PBR Z-Score와 별도 계열이며 음수·양수를 저평가·고평가 또는 매매 신호로 해석하지 않는다.",
    "comparison": "1개월 전·1주일 전은 원문 비교 구간명이다. 정확한 관측 날짜를 임의로 부여하지 않았다. 변화는 지표포인트이며 수익률·표준편차가 아니다.",
    "missing": "업종별 수치는 미제공. 이름만 나온 업종을 0으로 채우거나 정량 순위를 만들지 않는다."
  },
  "snapshots": [
    {
      "id": "mirae-crowding-2026-11-27",
      "publishedAt": "2026-11-30",
      "publishedTime": "07:29",
      "observedAt": "2026-11-27",
      "publisher": "미래에셋증권 전략/퀀트 유명간",
      "title": "[11/30 퀀트 Daily] 시장/업종 쏠림 지표 모니터링",
      "url": "https://han.gl/Tgyda",
      "verification": "사용자 제공 전문 수치 확인 · 원보고서 접근 불가 · 산식 미확인",
      "markets": [
        {
          "id": "kospi",
          "label": "KOSPI",
          "value": -1.09,
          "comparisons": [
            {
              "period": "1개월 전",
              "observedAt": null,
              "value": -0.82
            },
            {
              "period": "1주일 전",
              "observedAt": null,
              "value": -1
            }
          ]
        },
        {
          "id": "kosdaq",
          "label": "KOSDAQ",
          "value": -1.07,
          "comparisons": [
            {
              "period": "1개월 전",
              "observedAt": null,
              "value": -1.28
            },
            {
              "period": "1주일 전",
              "observedAt": null,
              "value": -1.31
            }
          ]
        }
      ],
      "sectorLevelMentions": null,
      "sectorIncreaseMentions": [
        "운송",
        "증권",
        "호텔/레저",
        "에너지",
        "미디어",
        "유틸리티"
      ],
      "sectorValues": null,
      "sourceText": "(시장 쏠림 지표, 11/27 기준)\nKOSPI: -1.09 (1주일 전 -1.00, 1개월 전 -0.82)\nKOSDAQ: -1.07 (1주일 전 -1.31, 1개월 전 -1.28)\n(쏠림 지표 ↑)\n(쏠림 지표 상승폭 ↑) 운송, 증권, 호텔/레저, 에너지, 미디어, 유틸리티"
    }
  ],
  "flowReports": [
    {
      "id": "mirae-flow-2026-11-23-27",
      "publishedAt": "2026-11-30",
      "publishedTime": "08:06",
      "start": "2026-11-23",
      "end": "2026-11-27",
      "publisher": "미래에셋증권 김석환·윤재홍",
      "url": "https://han.gl/slNbg",
      "verification": "사용자 제공 전문 · 원보고서 접근 불가",
      "unit": "억원 · 기간/시장/상품별 범위 표시",
      "rows": [
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "외국인",
          "value": 954,
          "comparison": "순매수 전환"
        },
        {
          "group": "현물",
          "scope": "KOSPI · 5거래일",
          "actor": "외국인",
          "value": -2277,
          "comparison": "순매도 축소"
        },
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "기관",
          "value": 38000,
          "comparison": "순매수 전환 · 원문 3.8조원"
        },
        {
          "group": "현물",
          "scope": "반도체 · 5거래일",
          "actor": "외국인",
          "value": -564,
          "comparison": "순매도 축소"
        },
        {
          "group": "현물",
          "scope": "반도체 · 5거래일",
          "actor": "기관",
          "value": 3101,
          "comparison": "순매수 전환"
        },
        {
          "group": "프로그램",
          "scope": "비차익 · 5거래일",
          "actor": "전체",
          "value": 13000,
          "comparison": "순매수 전환 · 원문 1.3조원"
        },
        {
          "group": "선물",
          "scope": "KOSPI200 Big+Mini · 5거래일",
          "actor": "외국인",
          "value": 12000,
          "comparison": "순매수 지속 · 원문 1.2조원"
        },
        {
          "group": "선물",
          "scope": "KOSPI200 Big+Mini · 11/27 하루",
          "actor": "외국인",
          "value": -11000,
          "comparison": "원문 1.1조원 순매도"
        },
        {
          "group": "ETF",
          "scope": "전체 자산 · 5거래일",
          "actor": "개인",
          "value": 2534,
          "comparison": "직전 1.4조원에서 축소"
        },
        {
          "group": "ETF",
          "scope": "한국 주식형 · 5거래일",
          "actor": "개인",
          "value": -104,
          "comparison": "순매도 전환"
        },
        {
          "group": "ETF",
          "scope": "한국 주식 인버스 · 5거래일",
          "actor": "개인",
          "value": 85,
          "comparison": "순매수 전환"
        },
        {
          "group": "ETF",
          "scope": "해외 주식형 · 5거래일",
          "actor": "개인",
          "value": 2819,
          "comparison": "미국 대표 지수 위주"
        },
        {
          "group": "ETF",
          "scope": "반도체 · 5거래일",
          "actor": "개인",
          "value": -1065,
          "comparison": "순매도 전환"
        },
        {
          "group": "ETF",
          "scope": "코스닥150 · 5거래일",
          "actor": "개인",
          "value": 988,
          "comparison": "개별 ETF 기준"
        },
        {
          "group": "ETF",
          "scope": "코스닥150 레버리지 · 5거래일",
          "actor": "개인",
          "value": -771,
          "comparison": "개별 ETF 기준"
        }
      ],
      "industryFlows": [
        {
          "actor": "외국인",
          "items": [
            [
              "IT하드웨어",
              2165
            ],
            [
              "기계",
              1940
            ],
            [
              "화장품",
              -2220
            ],
            [
              "은행",
              -1799
            ]
          ]
        },
        {
          "actor": "기관",
          "items": [
            [
              "IT가전",
              8636
            ],
            [
              "건강관리",
              6430
            ]
          ]
        }
      ],
      "note": "현물·선물·ETF는 다른 상품과 시장이다. 서로 더하거나 전체 시장을 KOSPI와 같은 범위로 취급하지 않는다. 외국인 선물 미결제약정은17.6만→18.7만 계약으로 증가했으나 매수/매도 방향을 미결제약정만으로 확정하지 않는다."
    },
    {
      "id": "mirae-flow-2026-12-07-11",
      "publishedAt": "2026-12-14",
      "publishedTime": "08:26",
      "start": "2026-12-07",
      "end": "2026-12-11",
      "publisher": "미래에셋증권 김석환·윤재홍",
      "url": "https://han.gl/pwzzf",
      "verification": "사용자 제공 텔레그램 전문에서 확인 · 연결 PDF 접근 불가",
      "unit": "억원 · 기간/시장/상품별 범위 표시",
      "rows": [
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "외국인",
          "value": -62000,
          "comparison": "순매도 전환 · 원문 6.2조원"
        },
        {
          "group": "현물",
          "scope": "KOSPI · 5거래일",
          "actor": "외국인",
          "value": -58000,
          "comparison": "원문 5.8조원"
        },
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "기관",
          "value": -9000,
          "comparison": "순매도 지속 · 원문 0.9조원"
        },
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "개인",
          "value": 26000,
          "comparison": "원문 2.6조원"
        },
        {
          "group": "현물",
          "scope": "반도체 · 5거래일",
          "actor": "외국인",
          "value": -46000,
          "comparison": "순매도 전환 · 원문 4.6조원"
        },
        {
          "group": "현물",
          "scope": "반도체 · 5거래일",
          "actor": "기관",
          "value": -19000,
          "comparison": "순매도 확대 · 원문 1.9조원"
        },
        {
          "group": "프로그램",
          "scope": "비차익 · 5거래일",
          "actor": "전체",
          "value": -23000,
          "comparison": "순매도 전환 · 원문 2.3조원"
        },
        {
          "group": "선물",
          "scope": "KOSPI200 Big+Mini · 5거래일",
          "actor": "외국인",
          "value": 14000,
          "comparison": "순매수 확대 · 원문 1.4조원"
        },
        {
          "group": "선물",
          "scope": "KOSPI200 Big+Mini · 5거래일",
          "actor": "투신",
          "value": -18000,
          "comparison": "순매도 확대 · 원문 1.8조원"
        },
        {
          "group": "종목선물",
          "scope": "SK하이닉스 · 5거래일",
          "actor": "외국인",
          "value": -6618,
          "comparison": "순매도 지속"
        },
        {
          "group": "옵션",
          "scope": "KOSPI200 콜 · 5거래일",
          "actor": "외국인",
          "value": 224,
          "comparison": "순매수"
        },
        {
          "group": "옵션",
          "scope": "KOSPI200 풋 · 5거래일",
          "actor": "외국인",
          "value": -321,
          "comparison": "순매도"
        },
        {
          "group": "옵션",
          "scope": "KOSPI200 풋 · 5거래일",
          "actor": "금융투자",
          "value": 386,
          "comparison": "순매수"
        },
        {
          "group": "ETF",
          "scope": "전체 자산 · 5거래일",
          "actor": "개인",
          "value": 7705,
          "comparison": "직전 -3,605억원에서 순매수 전환"
        },
        {
          "group": "ETF",
          "scope": "한국 주식형 · 5거래일",
          "actor": "개인",
          "value": 6585,
          "comparison": "순매수 전환"
        },
        {
          "group": "ETF",
          "scope": "한국 주식 인버스 · 5거래일",
          "actor": "개인",
          "value": -2558,
          "comparison": "순매도 전환"
        },
        {
          "group": "ETF",
          "scope": "해외 주식형 · 5거래일",
          "actor": "개인",
          "value": 3053,
          "comparison": "순매수 지속"
        },
        {
          "group": "ETF",
          "scope": "한국 대표 지수 · 5거래일",
          "actor": "개인",
          "value": 4352,
          "comparison": "국내 주식형 세부"
        },
        {
          "group": "ETF",
          "scope": "반도체 · 5거래일",
          "actor": "개인",
          "value": 1359,
          "comparison": "국내 주식형 세부"
        }
      ],
      "industryFlows": [
        {
          "actor": "외국인",
          "items": [
            [
              "반도체",
              -46000
            ],
            [
              "IT하드웨어",
              -7076
            ],
            [
              "IT가전",
              2175
            ],
            [
              "운송",
              1786
            ]
          ]
        },
        {
          "actor": "기관",
          "items": [
            [
              "반도체",
              -19000
            ],
            [
              "인터넷",
              3391
            ],
            [
              "IT하드웨어",
              2623
            ]
          ]
        }
      ],
      "note": "현물·선물·옵션·ETF는 상품 및 집계 범위별 수치다. 12월 10일 만기 후 KOSPI200 선물 미결제약정은 14.4만 계약이었다. 원문이 조원 단위로 제시한 값은 원문 정밀도를 유지해 억원으로 환산했다."
    },
    {
      "id": "mirae-flow-2026-12-14-18",
      "publishedAt": "2026-12-21",
      "publishedTime": "09:40",
      "start": "2026-12-14",
      "end": "2026-12-18",
      "publisher": "미래에셋증권 김석환·윤재홍",
      "url": "https://han.gl/OEjNb",
      "verification": "사용자 제공 텔레그램 전문 · 연결 PDF 미열람",
      "unit": "억원 · 기간/시장/상품별 범위 표시",
      "rows": [
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "외국인",
          "value": -55000,
          "comparison": "순매도 지속 · 원문 5.5조원"
        },
        {
          "group": "현물",
          "scope": "KOSPI · 5거래일",
          "actor": "외국인",
          "value": -54000,
          "comparison": "원문 5.4조원"
        },
        {
          "group": "현물",
          "scope": "전체 시장 · 5거래일",
          "actor": "기관",
          "value": 26000,
          "comparison": "순매수 전환 · 원문 2.6조원"
        },
        {
          "group": "프로그램",
          "scope": "비차익 · 5거래일",
          "actor": "전체",
          "value": -20000,
          "comparison": "순매도 지속 · 12/15 하루 -2.6조원"
        },
        {
          "group": "선물",
          "scope": "KOSPI200 Big+Mini · 5거래일",
          "actor": "외국인",
          "value": 21000,
          "comparison": "순매수 확대 · 원문 2.1조원"
        },
        {
          "group": "선물",
          "scope": "KOSPI200 Big+Mini · 5거래일",
          "actor": "금융투자",
          "value": -33000,
          "comparison": "순매도 전환 · 원문 3.3조원"
        },
        {
          "group": "옵션",
          "scope": "KOSPI200 콜 Big+Mini · 5거래일",
          "actor": "외국인",
          "value": 269,
          "comparison": "순매수 지속"
        },
        {
          "group": "옵션",
          "scope": "KOSPI200 풋 Big+Mini · 5거래일",
          "actor": "외국인",
          "value": 51,
          "comparison": "순매수 전환"
        },
        {
          "group": "옵션",
          "scope": "KOSPI200 콜 Big+Mini · 5거래일",
          "actor": "금융투자",
          "value": -280,
          "comparison": "순매도 전환"
        },
        {
          "group": "종목선물",
          "scope": "SK하이닉스 · 5거래일",
          "actor": "외국인",
          "value": -2104,
          "comparison": "순매도"
        },
        {
          "group": "종목선물",
          "scope": "삼성전자 · 5거래일",
          "actor": "외국인",
          "value": -485,
          "comparison": "순매도"
        },
        {
          "group": "종목선물",
          "scope": "삼성전기 · 5거래일",
          "actor": "외국인",
          "value": 584,
          "comparison": "순매수 전환"
        },
        {
          "group": "ETF",
          "scope": "전체 자산 · 5거래일",
          "actor": "개인",
          "value": 3623,
          "comparison": "직전 7,705억원보다 감소"
        },
        {
          "group": "ETF",
          "scope": "한국 주식형 · 5거래일",
          "actor": "개인",
          "value": -11,
          "comparison": "순매도 전환"
        },
        {
          "group": "ETF",
          "scope": "해외 주식형 · 5거래일",
          "actor": "개인",
          "value": 955,
          "comparison": "순매수 지속"
        },
        {
          "group": "ETF",
          "scope": "금리물 · 5거래일",
          "actor": "개인",
          "value": 2246,
          "comparison": "순매수 확대"
        },
        {
          "group": "ETF",
          "scope": "한국 대표 지수 · 5거래일",
          "actor": "개인",
          "value": 177,
          "comparison": "순매수 축소"
        },
        {
          "group": "ETF",
          "scope": "대형(코스피) · 5거래일",
          "actor": "개인",
          "value": 1027,
          "comparison": "한국 대표 지수 세부"
        },
        {
          "group": "ETF",
          "scope": "중소형(코스닥) · 5거래일",
          "actor": "개인",
          "value": -853,
          "comparison": "한국 대표 지수 세부"
        },
        {
          "group": "ETF",
          "scope": "반도체 · 5거래일",
          "actor": "개인",
          "value": -593,
          "comparison": "순매도 전환"
        }
      ],
      "industryFlows": [
        {
          "actor": "외국인",
          "items": [
            [
              "반도체",
              -32000
            ],
            [
              "자동차",
              -3020
            ],
            [
              "증권",
              -2673
            ]
          ]
        },
        {
          "actor": "기관",
          "items": [
            [
              "반도체",
              9204
            ],
            [
              "자동차",
              3278
            ],
            [
              "건강관리",
              3265
            ]
          ]
        }
      ],
      "note": "KOSPI200 선물 미결제약정은 만기 이후 15.5만 계약으로 늘었다. 현물·선물·옵션·ETF는 상품과 범위가 다르며, 조원 단위 원문은 정밀도를 유지해 억원으로 환산했다."
    }
  ]
};
