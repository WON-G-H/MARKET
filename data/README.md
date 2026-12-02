# Market Ledger data layout

The website renders data registered under `window.MARKET_LEDGER`.

- `core.js`: dashboard, current regime, update metadata and primary metrics
- `macro.js`: latest macro and cross-asset state
- `korea.js`: latest Korea market state
- `ideas.js`: Idea Lab records and status metadata
- `macro-trader.js`: Telegram posts supplied by the user, with dated summaries and the original text
- `quant.js`: browser-ready sector PER/PBR Z-Score history from user-supplied reports
- `quant/observations.json`: canonical Quant snapshots; source images and extraction evidence are stored alongside it
- `quant/crowding.json` and `quant-crowding.js`: separate Mirae crowding observations and dated flow reports; identical canonical/browser data
- `quant/sector-factors.json` and `quant-sector-factors.js`: independent Shinhan WI26 explicit earnings/36-month PER Z/flow tables
- `portfolio.js`: portfolio and decision records
- `daily/daily-YYYY-MM.js`: monthly Daily Research archive and its addenda
- `weekly/weekly-YYYY.js`: annual Weekly Report archive
- `calendar/calendar-YYYY-MM.js`: monthly macro event archive
- `archive/`: legacy migration inputs; never loaded by `index.html`

Daily updates modify the matching monthly file directly. Revisions use `updatedAt` and `revisionNote`; they do not create update or revised overlay files.

Live/latest values belong in `core.js`, `macro.js`, or `korea.js`. Historical values used in a report remain inside that Daily report for later review.

Macro Trader 글은 `window.MARKET_LEDGER.macroTrader.items`에 저장한다. 글마다 게시일과 주제를 기준으로 찾을 수 있으며, 식별자는 게시일과 글 제목을 바탕으로 정한다. `title`은 목록의 한글 제목, `originalTitle`과 `original`은 사용자가 제공한 제목과 본문, `source`는 원문에 적힌 출처다. 게시 시각은 알 수 있을 때 `time`에 한국시간으로 기록한다. `summary`, `points`, `limits`에는 요지, 근거와 전달 경로, 가정이나 자료 한계를 적는다. 원문의 전망이나 추정은 글의 주장으로 표시한다. 새 글을 추가할 때 `index.html`에서 해당 데이터의 버전도 갱신한다.

Idea Lab 보관함은 `index.html#ideas`로 접근한다. 보관함에 들어간 상태에서는 상단 검색으로 Idea Lab 기록을 찾을 수 있다.

Quant는 `index.html#quant`로 접근한다. 날짜·비교일·PER/PBR·섹터 선택은 URL에 유지되며, 전체 검색에서도 섹터별 화면을 찾을 수 있다. `quant/observations.json`의 값을 `quant.js`에 그대로 담아 로컬에서도 네트워크 요청 없이 읽는다. canonical JSON과 표시용 JS를 따로 편집하지 않는다. `tools/quant_extract.py`로 같은 Chartbook의 실제 현재값 마커를 추출한 뒤 원도표를 대조하고 `tools/quant_store.py --input <draft.json> --reviewed`로 누적한다. 추출 과정의 좌표·축·파일 해시와 원도표 이미지를 함께 보존한다. 차트 판독 근사치는 소수 첫째 자리로 표시하며 실제 관측일이 없으면 발행일을 종가일로 바꾸지 않는다. 수치나 산출 기준이 불명확하면 빈칸·미확인으로 남기고 다른 지표의 점수를 가져와 채우지 않는다. 상세 규칙은 `../research-notes/quant-operating-guide.md` 참조.

Quant의 `#quant?series=crowding` 탭은 미래에셋 쏠림·수급을 독립 표시한다. `quant/crowding.json`과 `quant-crowding.js`는 같은 자료를 담는다. 쏠림은 관측일·게시일·상대 비교 구간을 보존하며 산식 미확인 값에는 σ나 매매 의미를 부여하지 않는다. 업종명만 제공되면 점수를 생성하지 않는다. Weekly Flow는 매매 기간·상품·시장·주체·단위를 따로 기록한다. `assets/quant-crowding.js`는 기존 Quant 라우팅에 탭·검색·CSV를 추가하며 기존 밸류에이션 저장 및 추출 경로는 유지한다.

기본 Quant는 `series=sector-factors`의 최신 WI26 표를 연다. 12/2 Tactical Insight17쪽의 명시 수치와 원표 이미지를 보존하고26개 업종의 PER Z(36개월)·EPS3M 로그변화·2027F 리비전을 차트로 전환한다. 외국인·기관20일/시총 비율도 별도 표시한다. canonical/browser 자료는 동일하며 기존 대분류 근사치·쏠림과 합치지 않는다. 별도 관측일 미기재는null로 남기고 발행일을 표시한다. 같은 계열의 다음 표는 snapshots에 누적한다.

Phase 2: `tools/collect-market.ps1` collects official Treasury CMT rates and updates only the two Treasury Dashboard cards in `core.js`, plus `marketDataStatus`. It refreshes the `core.js` cache version in `index.html`. `dashboard.judgmentAsOf` is maintained by the AI author when the Dashboard interpretation changes, never by the collector. Macro, Korea, Regime and historical reports are not synchronized automatically. Use `-CollectOnly` for collection without Dashboard writes. See `tools/README.md` for details.

Idea Lab uses canonical Narrative schema v3. Every record is self-contained inside `ideas.items[n]`; rendering does not merge legacy fields or a separate metadata object. Each record preserves `originalHypothesis` and separately maintains a one-line `currentView`, the explanatory `currentThesis`, `direction`, `confidence`, evidence balance, decision thresholds, next validation and structured research logs. A `signalBoard` is optional and appears only when current values and thresholds materially help the research. Complex external reports may additionally use internal `sourceAnalysis` data to preserve a full main hypothesis, independently rated sub-hypotheses and exact `AND` / `OR` / `N-of-M` / `SEQUENTIAL` / `INVALIDATION` rules; simpler Ideas omit it. Unless the source itself uses those terms, the UI does not expose the internal identifiers or operators and instead renders their exact meaning as natural-language research prose. `status` is either `검증 중` or `종료`; a closed record also requires `outcome` and a complete `finalView`. Closed Narratives are immutable and later questions become new records linked as related research.
