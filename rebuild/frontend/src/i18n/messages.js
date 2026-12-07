import { aboutMessages } from "./aboutMessages.js";
import { statusMessages } from "./statusMessages.js";
import { geoMessages } from "./geoMessages.js";
import { welcomeGuideMessages } from "./welcomeGuideMessages.js";
import { reportMessages } from "./reportMessages.js";
// Korean source key | English | Japanese | Simplified Chinese | Traditional Chinese
export const messages = `부산 관광 나침반|Busan Tourism Compass|釜山観光コンパス|釜山旅游指南针|釜山旅遊指南針
외국인 관광 데이터로 읽는 부산|Busan through tourism data|観光データで見る釜山|用旅游数据了解釜山|用旅遊資料了解釜山
맙소사 프로젝트 로고|Mapsosa logo|Mapsosaロゴ|Mapsosa标志|Mapsosa標誌
관광 정책 지원|Tourism Policy|観光政策支援|旅游政策支持|旅遊政策支援
상권 분석 지원|Business Insights|商圏分析支援|商圈分析支持|商圈分析支援
관광 안내|Travel Guide|観光案内|旅游指南|旅遊指南
통합 캘린더|Events Calendar|イベントカレンダー|活动日历|活動日曆
국가별 방문 및 소비|Visits & Spending by Country|国別の訪問・消費|各国到访与消费|各國到訪與消費
분석 리포트|Analysis Report|分析レポート|分析报告|分析報告
국가별 예상 관광객 수|Visitor Forecast|国別観光客予測|各国游客预测|各國旅客預測
방문 및 소비 패턴 분석|Visit & Spending Patterns|訪問・消費パターン分析|到访与消费模式分析|到訪與消費模式分析
방문 패턴 분석|Visit Patterns|訪問パターン分析|到访模式分析|到訪模式分析
소비 패턴 분석|Spending Patterns|消費パターン分析|消费模式分析|消費模式分析
주간 행사 알림|Weekly Event Alerts|週間イベント通知|每周活动提醒|每週活動通知
교통이 편리한 숙박시설|Stays near Transit|交通に便利な宿泊施設|交通便利的住宿|交通便利的住宿
관광지 및 체험형 시설|Attractions & Experiences|観光スポット・体験施設|景点与体验设施|景點與體驗設施
추천 코스|Suggested Itineraries|おすすめコース|推荐路线|推薦路線
부산 테마 코스 찾기|Find a Busan themed course|釜山のテーマ別コースを探す|查找釜山主题路线|查找釜山主題路線
구군과 여행 테마를 고르고 원하는 여행 방식을 적어 보세요.|Choose a district and theme, then describe your travel style.|地区とテーマを選び、希望する旅のスタイルを入力してください。|选择地区和主题，再描述您的旅行方式。|選擇地區與主題，再描述您的旅行方式。
구군|District|地区|地区|地區
전체 구군|All districts|すべての地区|所有地区|所有地區
여행 테마|Trip theme|旅行テーマ|旅行主题|旅行主題
전체 테마|All themes|すべてのテーマ|所有主题|所有主題
원하는 여행을 적어 주세요|Describe the trip you want|希望する旅行を入力してください|描述您想要的旅行|描述您想要的旅行
예: 해운대구에서 바다 풍경을 보며 걷는 도보여행 코스|Example: A walking route with ocean views in Haeundae|例：海雲台で海の景色を楽しむ散歩コース|示例：在海云台欣赏海景的徒步路线|範例：在海雲台欣賞海景的步行路線
코스 찾기|Find courses|查找路线|查找路线|尋找路線
코스 찾는 중…|Searching courses…|コースを検索中…|正在搜索路线…|正在搜尋路線…
첫 검색은 로컬 검색 인덱스를 준비하느라 조금 더 걸릴 수 있습니다.|The first search may take longer while the local index is prepared.|初回検索ではローカル検索インデックスの準備に時間がかかる場合があります。|首次搜索可能需要一些时间来准备本地索引。|首次搜尋可能需要一些時間來準備本機索引。
추천 코스|Recommended courses|おすすめコース|推荐路线|推薦路線
검색 조건에 맞는 코스를 찾지 못했습니다. 구군이나 테마를 넓혀 다시 검색해 보세요.|No courses matched. Try widening the district or theme.|条件に合うコースが見つかりません。地区やテーマを広げてください。|没有找到符合条件的路线。请扩大地区或主题范围。|找不到符合條件的路線。請擴大地區或主題範圍。
장소|Places|場所|地点|地點
주소|Address|住所|地址|地址
교통 안내|Getting there|アクセス|交通信息|交通資訊
운영 시간|Hours|営業時間|开放时间|開放時間
홈페이지 열기|Visit website|ウェブサイト|打开网站|開啟網站
관광 통계 참고 (NL2SQL)|Tourism data context (NL2SQL)|観光統計の参考（NL2SQL）|旅游统计参考（NL2SQL）|觀光統計參考（NL2SQL）
함께 보는 관광 통계|Additional tourism statistics|参考観光統計|补充旅游统计|補充觀光統計
질문 관련 관광 통계|Tourism statistics for your question|質問に関連する観光統計|与问题相关的旅游统计|與問題相關的觀光統計
관광 통계를 조회하지 못해 CSV 코스 검색 결과만 표시합니다.|Tourism statistics are unavailable; showing CSV course matches only.|観光統計を取得できないため、CSVのコース検索結果のみ表示しています。|无法查询旅游统计数据，仅显示 CSV 路线搜索结果。|無法查詢旅遊統計資料，僅顯示 CSV 路線搜尋結果。
참고할 관광 통계 결과가 없어 코스 정보만 표시합니다.|No matching tourism statistics were found; showing course information only.|参考できる観光統計がないため、コース情報のみ表示します。|没有找到可参考的旅游统计数据，仅显示路线信息。|沒有找到可參考的觀光統計資料，僅顯示路線資訊。
관광 통계를 조회하지 못해 코스 정보를 먼저 표시합니다.|Could not retrieve tourism statistics; showing course information.|観光統計を取得できないため、コース情報を表示します。|无法查询旅游统计数据，先显示路线信息。|無法查詢觀光統計資料，先顯示路線資訊。
코스 정보 출처: 부산 테마 여행 CSV|Course source: Busan themed trip CSV|コース情報：釜山テーマ旅行CSV|路线来源：釜山主题旅行 CSV|路線來源：釜山主題旅行 CSV
국가별 특성 유형화|Country Profiles|国別の特性分類|国家特征分类|國家特徵分類
프로젝트 소개|About the Project|プロジェクト紹介|项目介绍|專案介紹
분석 범위|Analysis Scope|分析範囲|分析范围|分析範圍
데이터 출처·기준|Sources & Definitions|データ出典・基準|数据来源与标准|資料來源與標準
관련 사이트|Related Sites|関連サイト|相关网站|相關網站
한국관광 데이터랩|Korea Tourism Data Lab|韓国観光データラボ|韩国旅游数据实验室|韓國觀光資料實驗室
관광지식정보시스템|Tourism Knowledge Portal|観光知識情報システム|旅游知识信息系统|觀光知識資訊系統
비짓부산|Visit Busan|Visit Busan|Visit Busan|Visit Busan
부산광역시 홈페이지|Busan City Website|釜山広域市公式サイト|釜山市官网|釜山市官網
맨 위로 ↑|Back to top ↑|ページ上部へ ↑|返回顶部 ↑|回到頂端 ↑
주 메뉴|Main navigation|メインメニュー|主菜单|主選單
하위 메뉴|Submenu|サブメニュー|子菜单|子選單
사이트 안내|Site information|サイト案内|网站信息|網站資訊
로그아웃|Log out|ログアウト|退出登录|登出
로그아웃 중…|Logging out…|ログアウト中…|正在退出…|正在登出…
로그아웃하지 못했습니다. 다시 시도해 주세요.|Could not log out. Please try again.|ログアウトできませんでした。再度お試しください。|退出失败，请重试。|登出失敗，請重試。
보기|Explore|見る|查看|查看
바로보기|Explore|詳しく見る|查看详情|查看詳情
준비 중|Coming soon|準備中|准备中|準備中
국가별 방문과 소비 특성을 비교해 관광 정책의 방향을 살펴봅니다.|Compare visits and spending by country to inform tourism policy.|国別の訪問・消費特性を比較し、観光政策を検討します。|比较各国到访与消费特征，为旅游政策提供参考。|比較各國到訪與消費特徵，作為旅遊政策參考。
국가별 방문 비중과 소비 규모, 월별 변화를 비교합니다.|Compare visitor shares, spending and monthly trends by country.|国別の訪問割合、消費規模、月別推移を比較します。|比较各国到访占比、消费规模与月度变化。|比較各國到訪占比、消費規模與每月變化。
방문 계절과 성장률, 소비 특성이 비슷한 국가들을 살펴봅니다.|Explore countries with similar seasonal, growth and spending patterns.|訪問季節、成長率、消費特性が似た国を確認します。|查看到访季节、增长率与消费特征相近的国家。|查看到訪季節、成長率與消費特徵相近的國家。
관광 데이터의 주요 흐름을 정리한 리포트를 제공합니다.|Review key tourism trends in a concise report.|観光データの主な動向をレポートで確認できます。|通过报告了解旅游数据的主要趋势。|透過報告了解觀光資料的主要趨勢。
조건 변화에 따른 관광 수요를 시뮬레이션합니다.|Explore tourism demand under different conditions.|条件の変化による観光需要をシミュレーションします。|模拟条件变化下的旅游需求。|模擬條件變化下的旅遊需求。
지역별 방문객과 소비 흐름을 살펴 상권 운영에 필요한 정보를 확인합니다.|Explore local visitor and spending trends for business planning.|地域別の訪問・消費動向から商圏運営に必要な情報を確認します。|了解各地区游客与消费趋势，为商圈运营提供参考。|了解各地區旅客與消費趨勢，作為商圈營運參考。
구·군별 방문 규모와 연령·성별 구성, 언어권별 관심 관광지를 살펴봅니다.|Explore district visits, age and gender profiles, and attractions by language.|区・郡別の訪問規模、年齢・性別構成、言語別の人気スポットを確認します。|查看各区郡到访规模、年龄性别构成及各语言群体关注的景点。|查看各區郡到訪規模、年齡性別組成及各語言群體關注的景點。
구·군별 소비 규모와 업종 구성, 국가별 월간 소비 흐름을 비교합니다.|Compare district spending, industry mix and monthly spending by country.|区・郡別の消費規模、業種構成、国別の月間消費を比較します。|比较各区郡消费规模、行业构成与各国月度消费。|比較各區郡消費規模、行業組成與各國每月消費。
관심 있는 부산 행사 소식을 원하는 요일에 이메일로 받아봅니다.|Receive Busan event updates by email on your preferred days.|釜山のイベント情報を希望の曜日にメールで受け取れます。|在指定星期通过邮件接收釜山活动信息。|於指定星期透過電子郵件接收釜山活動資訊。
부산의 교통과 관광 정보를 살펴 여행을 준비합니다.|Plan your trip with Busan transport and tourism information.|釜山の交通・観光情報で旅行の準備をしましょう。|查看釜山交通与旅游信息，规划行程。|查看釜山交通與旅遊資訊，規劃行程。
지하철 노선과 역 위치를 지도로 확인합니다.|Find metro lines and stations on the map.|地下鉄路線と駅の位置を地図で確認します。|在地图上查看地铁线路与车站位置。|在地圖上查看地鐵路線與車站位置。
부산의 지역과 교통 정보를 지도로 살펴봅니다.|Explore Busan districts and transport on the map.|釜山の地域・交通情報を地図で確認します。|在地图上查看釜山各地区与交通信息。|在地圖上查看釜山各地區與交通資訊。
관심 있는 테마에 맞춰 부산 여행 코스를 찾아봅니다.|Discover Busan itineraries matching your interests.|興味のあるテーマに合わせて釜山の旅行コースを探します。|寻找符合兴趣主题的釜山旅行路线。|尋找符合興趣主題的釜山旅行路線。
노선을 선택해 부산의 지하철과 역 위치를 확인해 보세요.|Select a line to find Busan metro routes and stations.|路線を選択して釜山の地下鉄と駅を確認しましょう。|选择线路，查看釜山地铁与车站位置。|選擇路線，查看釜山地鐵與車站位置。
지도를 통해 부산의 관광지를 살펴보세요.|Explore Busan attractions on the map.|釜山の観光スポットを地図で探しましょう。|在地图上探索釜山景点。|在地圖上探索釜山景點。
로그인|Log in|ログイン|登录|登入
관리자 로그인|Admin Login|管理者ログイン|管理员登录|管理員登入
로그인 닫기|Close login|ログインを閉じる|关闭登录|關閉登入
아이디|Username|ユーザー名|用户名|使用者名稱
비밀번호|Password|パスワード|密码|密碼
로그인 중…|Logging in…|ログイン中…|正在登录…|正在登入…
관리자 계정으로만 이용할 수 있습니다.|An administrator account is required.|管理者アカウントが必要です。|仅管理员账号可使用。|僅管理員帳號可使用。
아이디 혹은 비밀번호가 틀렸습니다.|Incorrect username or password.|ユーザー名またはパスワードが正しくありません。|用户名或密码错误。|使用者名稱或密碼錯誤。
로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.|Login failed. Please try again later.|ログインに失敗しました。再度お試しください。|登录失败，请稍后重试。|登入失敗，請稍後重試。
해당 페이지는 사이트 관리자만 이용할 수 있습니다.|This page is available to administrators only.|このページは管理者専用です。|此页面仅供管理员使用。|此頁面僅供管理員使用。
행사 기획 상담은 로그인 후 이용할 수 있습니다.|Log in to use event planning advice.|イベント企画相談にはログインが必要です。|登录后可使用活动策划咨询。|登入後可使用活動規劃諮詢。
계정 발급이 필요하시면 이메일로 문의해 주세요.|Contact us by email to request an account.|アカウント発行はメールでお問い合わせください。|如需账号，请通过邮件联系我们。|如需帳號，請透過電子郵件聯絡我們。
챗봇|Chatbot|チャットボット|聊天助手|聊天助理
관광 데이터로 보는 부산|Busan through tourism data|観光データで見る釜山|从旅游数据看釜山|從觀光資料看釜山
홀리모올리|Holy Moly|ホーリーモーリー|Holy Moly|Holy Moly
부산 관광 도우미|Busan Tourism Assistant|釜山観光アシスタント|釜山旅游助手|釜山旅遊助理
채팅 초기화|Reset chat|チャットをリセット|重置聊天|重設聊天
챗봇 닫기|Close chat|チャットを閉じる|关闭聊天|關閉聊天
챗봇 열기|Open chat|チャットを開く|打开聊天|開啟聊天
그래프 해석|Chart insights|グラフ解説|图表解读|圖表解讀
행사 기획 상담|Event planning|イベント企画相談|活动策划咨询|活動規劃諮詢
데이터 질문|Ask about data|データへの質問|数据问答|資料問答
질문 이어가는 중|Data Q&A active|質問を継続中|数据问答中|資料問答中
상담 이어가는 중|Planning active|相談を継続中|咨询进行中|諮詢進行中
그래프를 함께 참고하려면 @그래프해석을 넣어 주세요.|Select Chart insights to refer to the current charts.|現在のグラフを参照するには「グラフ解説」を選択してください。|选择“图表解读”可参考当前图表。|選擇「圖表解讀」可參考目前圖表。
답변이 완전히 끝나지 않았습니다. 이어서 설명해 달라고 요청해 주세요.|The response was cut short. Ask to continue.|回答が途中で終了しました。続きを依頼してください。|回答未完成，可要求继续说明。|回答未完成，可要求繼續說明。
참고 데이터|Reference data|参照データ|参考数据|參考資料
답변을 작성하고 있습니다.|Writing a response…|回答を作成中です…|正在生成回答…|正在產生回答…
일부 데이터 로딩 중|Some data is loading|一部データを読み込み中|部分数据加载中|部分資料載入中
메시지|Message|メッセージ|消息|訊息
궁금한 관광 데이터나 후속 질문을 입력해주세요|Ask about tourism data or a follow-up question|観光データや追加の質問を入力してください|请输入旅游数据问题或后续问题|請輸入觀光資料問題或後續問題
기획 조건이나 후속 질문을 입력해주세요|Enter planning details or a follow-up question|企画条件や追加の質問を入力してください|请输入策划条件或后续问题|請輸入規劃條件或後續問題
메시지를 입력해주세요|Type a message|メッセージを入力してください|请输入消息|請輸入訊息
메시지 보내기|Send message|メッセージを送信|发送消息|傳送訊息
키워드 뒤에 질문을 입력해 주세요.|Enter a question after the keyword.|キーワードの後に質問を入力してください。|请在关键词后输入问题。|請在關鍵字後輸入問題。
행사 기획 상담은 로그인 후 이용해 주세요.|Please log in for event planning advice.|イベント企画相談にはログインしてください。|请登录后使用活动策划咨询。|請登入後使用活動規劃諮詢。
답변을 받지 못했습니다. 다시 시도해 주세요.|Could not get a response. Please try again.|回答を取得できませんでした。再度お試しください。|未能获取回答，请重试。|無法取得回答，請重試。
기본·상세 그래프의 해석 자료를 모두 포함합니다.|Includes data for overview and detailed charts.|基本・詳細グラフの両方のデータを含みます。|包含基本与详细图表数据。|包含基本與詳細圖表資料。
데이터를 불러오는 중입니다.|Loading data…|データを読み込み中…|正在加载数据…|正在載入資料…
지도를 불러오는 중입니다.|Loading map…|地図を読み込み中…|正在加载地图…|正在載入地圖…
방문|Visits|訪問|到访|到訪
소비|Spending|消費|消费|消費
기본|Overview|基本|基本|基本
상세|Details|詳細|详细|詳細
공통 조회 기간|Analysis period|共通集計期間|共同查询期间|共同查詢期間
시작월|Start month|開始月|开始月份|開始月份
종료월|End month|終了月|结束月份|結束月份
조회|Apply|表示|查询|查詢
국가|Country|国|国家|國家
구·군|District|区・郡|区郡|區郡
연월 선택|Select month|年月を選択|选择年月|選擇年月
연도 확인 중|Loading year|年を確認中|正在读取年份|正在讀取年份
선택 해제|Clear|選択を解除|清除选择|清除選擇
이전 달|Previous month|前の月|上个月|上個月
다음 달|Next month|次の月|下个月|下個月
시작월과 종료월을 선택해 주세요.|Select a start and end month.|開始月と終了月を選択してください。|请选择开始与结束月份。|請選擇開始與結束月份。
시작월은 종료월보다 늦을 수 없습니다.|Start month cannot be after end month.|開始月は終了月以前にしてください。|开始月份不能晚于结束月份。|開始月份不能晚於結束月份。
조회 기간은 최소 3개월로 선택해 주세요.|Select at least 3 months.|3か月以上の期間を選択してください。|请选择至少3个月。|請選擇至少3個月。
다시 시도|Retry|再試行|重试|重試
축제·행사|Festivals & Events|祭り・イベント|节庆活动|節慶活動
공연·전시|Shows & Exhibitions|公演・展示|演出展览|表演展覽
체험 프로그램|Experiences|体験プログラム|体验项目|體驗活動
스포츠|Sports|スポーツ|体育|體育
기타|Other|その他|其他|其他
주간 행사 일정 알림|Weekly Event Alerts|週間イベント通知|每周活动提醒|每週活動通知
관심 있는 부산 행사 소식을 원하는 요일에 이메일로 받아보세요.|Get Busan event updates by email on your preferred days.|釜山のイベント情報を希望の曜日にメールで受け取りましょう。|在指定星期通过邮件接收釜山活动信息。|於指定星期透過電子郵件接收釜山活動資訊。
알림 기간|Notification period|通知期間|提醒期间|通知期間
시작일|Start date|開始日|开始日期|開始日期
종료일|End date|終了日|结束日期|結束日期
알림 시작일|Alert start date|通知開始日|提醒开始日期|通知開始日期
알림 종료일|Alert end date|通知終了日|提醒结束日期|通知結束日期
종료일 없이 계속 받기|Keep receiving alerts|終了日を設定しない|持续接收提醒|持續接收通知
종료일은 시작일 이후로 선택해 주세요.|End date must not be before start date.|終了日は開始日以降にしてください。|结束日期不能早于开始日期。|結束日期不能早於開始日期。
행사 유형|Event categories|イベントの種類|活动类型|活動類型
알림 기간 달력|Alert calendar|通知期間カレンダー|提醒期间日历|通知期間日曆
MICE 행사|MICE events|MICEイベント|MICE活动|MICE活動
축제|Festivals|祭り|节庆|節慶
콘서트|Concerts|コンサート|演唱会|演唱會
오늘|Today|今日|今天|今天
일정 {{count}}건|{{count}} events|予定{{count}}件|{{count}}项活动|{{count}}項活動
선택한 행사 유형과 알림 기간에 해당하는 일정을 표시합니다.|Showing events matching your selected categories and alert period.|選択した種類と通知期間に該当する予定を表示します。|显示符合所选类型与提醒期间的活动。|顯示符合所選類型與通知期間的活動。
일정을 불러오는 중입니다.|Loading events.|予定を読み込み中です。|正在加载活动。|正在載入活動。
일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.|Could not load events. Please try again later.|予定を読み込めませんでした。しばらくしてから再試行してください。|无法加载活动，请稍后重试。|無法載入活動，請稍後重試。
선택한 날짜에 알림 대상 일정이 없습니다.|No matching events on the selected date.|選択した日に通知対象の予定はありません。|所选日期没有符合提醒条件的活动。|所選日期沒有符合通知條件的活動。
행사 일정 연동을 준비 중입니다. 달력의 배경은 선택한 알림 기간입니다.|Event integration is coming soon. Shading indicates your selected period.|イベント連携は準備中です。背景色は選択した通知期間です。|活动日程接入准备中，背景色表示所选提醒期间。|活動日程串接準備中，背景色表示所選通知期間。
발송 요일|Delivery days|配信曜日|发送星期|寄送星期
발송 설정|Delivery settings|配信設定|发送设置|寄送設定
알림 대상|Alert preferences|通知対象|提醒对象|通知對象
행사 일정|Event schedule|イベント日程|活动日程|活動日程
주소·장소 검색|Address and place search|住所・場所検索|地址和地点搜索|地址與地點搜尋
레이어 불투명도|Layer opacity|レイヤーの不透明度|图层不透明度|圖層不透明度
투명|Transparent|透明|透明|透明
불투명|Opaque|不透明|不透明|不透明
지도 내 장소·주소 검색|Search map places or addresses|地図内の場所・住所を検索|搜索地图内地点或地址|搜尋地圖內地點或地址
지도 데이터를 불러오는 중입니다.|Loading map data.|地図データを読み込み中です。|正在加载地图数据。|正在載入地圖資料。
주소 또는 장소명|Address or place name|住所または場所名|地址或地点名称|地址或地點名稱
주소 또는 장소명 검색|Search address or place|住所・場所名を検索|搜索地址或地点|搜尋地址或地點
검색|Search|検索|搜索|搜尋
검색 중…|Searching…|検索中…|搜索中…|搜尋中…
검색 결과|Search results|検索結果|搜索结果|搜尋結果
주소나 장소명을 2자 이상 입력해 주세요.|Enter at least 2 characters.|住所・場所名を2文字以上入力してください。|请输入至少2个字符。|請輸入至少2個字元。
주소나 장소명을 2~200자로 입력해 주세요.|Enter an address or place name of 2–200 characters.|住所・場所名を2～200文字で入力してください。|请输入2至200个字符的地址或地点名称。|請輸入2至200個字元的地址或地點名稱。
검색 결과가 없습니다. 주소나 장소명을 바꿔 검색해 주세요.|No results. Try a different address or place name.|結果がありません。住所・場所名を変えて検索してください。|未找到结果，请更换地址或地点名称。|找不到結果，請更換地址或地點名稱。
장소 검색에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.|Could not connect to place search. Please try again later.|場所検索に接続できませんでした。しばらくしてから再試行してください。|无法连接地点搜索，请稍后重试。|無法連線地點搜尋，請稍後再試。
검색 결과를 읽지 못했습니다. 잠시 후 다시 시도해 주세요.|Could not read search results. Please try again later.|検索結果を読み込めませんでした。しばらくしてから再試行してください。|无法读取搜索结果，请稍后重试。|無法讀取搜尋結果，請稍後再試。
행사 일정 페이지|Event schedule pages|イベント日程のページ|活动日程分页|活動日程分頁
이전 페이지|Previous page|前のページ|上一页|上一頁
다음 페이지|Next page|次のページ|下一页|下一頁
장소 정보 없음|Venue not provided|会場情報なし|暂无地点信息|暫無地點資訊
지도 보기|View map|地図を見る|查看地图|查看地圖
새 창|New window|新しいウィンドウ|新窗口|新視窗
발송 시간|Delivery time|配信時刻|发送时间|寄送時間
한국 시간 기준|Korea Standard Time|韓国標準時|韩国标准时间|韓國標準時間
이메일|Email|メール|电子邮箱|電子郵件
이메일 주소를 입력해 주세요|Enter your email address|メールアドレスを入力してください|请输入邮箱地址|請輸入電子郵件地址
알림 등록|Subscribe|通知を登録|订阅提醒|訂閱通知
알림 해지|Unsubscribe|通知を解除|取消订阅|取消訂閱
테스트 전송|Send test|テスト送信|发送测试邮件|寄送測試郵件
전송 중…|Sending…|送信中…|发送中…|寄送中…
등록 중…|Registering…|登録中…|正在订阅…|正在訂閱…
해지 중…|Unsubscribing…|解除中…|正在取消…|正在取消…
알림을 등록했습니다. 같은 이메일의 기존 설정은 새 설정으로 변경됩니다.|Alerts registered. Existing settings for this email have been updated.|通知を登録しました。同じメールアドレスの設定は更新されます。|提醒已订阅，同一邮箱的原设置已更新。|提醒已訂閱，同一信箱的原設定已更新。
해당 이메일의 알림을 해지했습니다.|Alerts for this email have been unsubscribed.|このメールアドレスの通知を解除しました。|已取消该邮箱的提醒。|已取消該信箱的提醒。
알림 설정을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.|Could not save alert settings. Please try again later.|通知設定を保存できませんでした。しばらくしてから再試行してください。|无法保存提醒设置，请稍后重试。|無法儲存提醒設定，請稍後再試。
알림 기간을 올바르게 선택해 주세요.|Select a valid alert period.|通知期間を正しく選択してください。|请选择有效的提醒期间。|請選擇有效的提醒期間。
알림 종료일은 오늘 이후로 선택해 주세요.|Select today or a later end date.|終了日は今日以降を選択してください。|结束日期请选择今天或之后。|結束日期請選擇今天或之後。
행사 유형을 하나 이상 선택해 주세요.|Select at least one event type.|イベントの種類を1つ以上選択してください。|请至少选择一种活动类型。|請至少選擇一種活動類型。
발송 요일을 하나 이상 선택해 주세요.|Select at least one delivery day.|配信曜日を1つ以上選択してください。|请至少选择一个发送日。|請至少選擇一個寄送日。
발송 시간을 올바르게 선택해 주세요.|Select a valid delivery time.|配信時刻を正しく選択してください。|请选择有效的发送时间。|請選擇有效的寄送時間。
발송일부터 7일간의 일정을 보내드립니다. 같은 이메일로 다시 등록하면 설정이 변경됩니다.|Receive events for the next 7 days. Register again with the same email to update settings.|配信日から7日間の予定をお届けします。同じメールアドレスで再登録すると設定が更新されます。|发送自发送日起7天内的活动。使用同一邮箱重新订阅可更新设置。|寄送自寄送日起7天內的活動。使用同一信箱重新訂閱可更新設定。
테스트 메일을 발송했습니다. 받은편지함과 스팸함을 확인해 주세요.|Test email sent. Check your inbox and spam folder.|テストメールを送信しました。受信箱と迷惑メールをご確認ください。|测试邮件已发送，请查看收件箱和垃圾邮件。|測試郵件已寄出，請查看收件匣與垃圾郵件。
테스트 메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.|Could not send the test email. Please try again later.|テストメールを送信できませんでした。しばらくしてから再試行してください。|测试邮件发送失败，请稍后重试。|測試郵件寄送失敗，請稍後重試。
올바른 이메일 주소를 입력해 주세요.|Enter a valid email address.|有効なメールアドレスを入力してください。|请输入有效的邮箱地址。|請輸入有效的電子郵件地址。
이메일 알림 등록과 발송 기능은 준비 중입니다.|Email subscriptions and delivery are coming soon.|メール通知の登録・配信機能は準備中です。|邮件订阅与发送功能准备中。|電子郵件訂閱與寄送功能準備中。
서비스 이용 안내|Service Guide|サービスのご案内|服务使用说明|服務使用說明
주요 질문 및 답변|Frequently Asked Questions|よくある質問|常见问题|常見問題
질문 대상|Audience|対象者|适用对象|適用對象
등록된 질문이 없습니다.|No questions yet.|登録された質問はありません。|暂无问题。|尚無問題。
공통|General|共通|通用|一般
부산시 관계자|City Officials|釜山市関係者|釜山市相关人员|釜山市相關人員
소상공인|Small Businesses|小規模事業者|小微商户|小型商家
외국인 방문객|International Visitors|外国人訪問者|外国游客|外國旅客
서비스와 데이터 이용|Service & Data|サービス・データの利用|服务与数据使用|服務與資料使用
이 사이트는 어떤 서비스인가요?|What does this site offer?|どのようなサービスですか？|这个网站提供什么服务？|這個網站提供什麼服務？
부산의 외국인 관광과 관련된 방문, 소비, 관광 정보를 살펴볼 수 있는 대시보드입니다.|A dashboard for exploring international visits, spending and tourism in Busan.|釜山の外国人観光の訪問・消費・観光情報を確認できるダッシュボードです。|展示釜山外国游客到访、消费及旅游信息的数据看板。|展示釜山外國旅客到訪、消費及旅遊資訊的儀表板。
관광 데이터 도우미에게 어떤 질문을 할 수 있나요?|What can I ask the tourism assistant?|観光データアシスタントには何を質問できますか？|可以向旅游数据助手提哪些问题？|可以向觀光資料助理提哪些問題？
사이트에서 제공하는 부산 관광 정보와 데이터에 관해 질문할 수 있습니다. 답변은 참고용으로 확인해 주세요.|Ask about Busan tourism information and data on this site. Answers are for reference.|本サイトの釜山観光情報・データについて質問できます。回答は参考情報です。|可询问网站提供的釜山旅游信息与数据，回答仅供参考。|可詢問網站提供的釜山旅遊資訊與資料，回答僅供參考。
도우미가 정보를 찾지 못하거나 답변하지 못하면 어떻게 하나요?|What if the assistant cannot find an answer?|情報や回答が見つからない場合は？|助手找不到信息或无法回答时怎么办？|助理找不到資訊或無法回答時怎麼辦？
질문의 지역, 기간, 주제를 더 구체적으로 적어 다시 질문해 주세요. 답변에 필요한 정보가 제공되지 않을 수도 있습니다.|Specify the location, period and topic. The necessary data may not be available.|地域・期間・テーマを具体的にして再度質問してください。必要な情報がない場合もあります。|请明确地区、期间和主题后重新提问，所需信息可能尚未提供。|請明確地區、期間與主題後重新提問，所需資訊可能尚未提供。
화면에 표시된 조건을 함께 확인하면 분석 결과를 더 정확히 읽을 수 있습니다.|Check displayed conditions when interpreting results.|画面の条件を確認すると分析結果をより正確に理解できます。|结合页面显示的条件，可更准确地理解分析结果。|結合頁面顯示的條件，可更準確地理解分析結果。
다루는 정보|Coverage|対象情報|涵盖信息|涵蓋資訊
부산의 외국인 관광과 관련된 방문, 소비, 관광 정보를 다룹니다.|We cover international visits, spending and tourism in Busan.|釜山の外国人観光に関連する訪問・消費・観光情報を扱います。|涵盖釜山外国游客到访、消费与旅游信息。|涵蓋釜山外國旅客到訪、消費與旅遊資訊。
화면별 기준|Page definitions|画面ごとの基準|页面标准|頁面標準
데이터의 기간, 지역 범위, 집계 단위가 다를 수 있으므로 각 차트의 표시 기준을 확인해 주세요.|Periods, areas and units may differ. Check each chart's definitions.|期間・地域・集計単位が異なる場合があるため、各グラフの基準をご確認ください。|数据期间、地区和统计单位可能不同，请确认图表标准。|資料期間、地區和統計單位可能不同，請確認圖表標準。
결과 해석|Interpreting results|結果の解釈|结果解读|結果解讀
예측과 추천 결과는 분석 조건에 따른 참고 정보이며 실제 결과를 보장하지 않습니다.|Forecasts and recommendations are conditional reference information, not guaranteed outcomes.|予測・推薦結果は条件に基づく参考情報であり、実際の結果を保証しません。|预测与推荐是基于分析条件的参考信息，不保证实际结果。|預測與推薦是基於分析條件的參考資訊，不保證實際結果。
데이터를 해석할 때 출처와 집계 기준을 함께 확인해 주세요.|Check sources and aggregation definitions when interpreting data.|データ解釈時は出典と集計基準をご確認ください。|解读数据时请确认来源与统计标准。|解讀資料時請確認來源與統計標準。
화면별 데이터|Data by page|画面別データ|各页面数据|各頁面資料
구체적인 출처와 집계 기준은 각 화면의 안내를 확인해 주세요.|See each page for specific sources and definitions.|具体的な出典・集計基準は各画面の案内をご確認ください。|具体来源与统计标准请参阅各页面说明。|具體來源與統計標準請參閱各頁面說明。
전체 목록 및 갱신 주기|Full list & Update frequency|全体一覧・更新頻度|完整列表与更新周期|完整清單與更新週期
확인 필요|To be confirmed|要確認|待确认|待確認
관광객 수 예측 시뮬레이션|Visitor Forecast Simulation|観光客数予測シミュレーション|游客数量预测模拟|旅客人數預測模擬
화면 미리보기|Preview|プレビュー|界面预览|介面預覽
크게 보기|Enlarge|拡大表示|放大查看|放大檢視
미리보기 닫기|Close preview|プレビューを閉じる|关闭预览|關閉預覽
예측 조건|Forecast settings|予測条件|预测条件|預測條件
예측 기준|Forecast baseline|予測基準|预测基准|預測基準
예측 모델|Forecast model|予測モデル|预测模型|預測模型
전체 국가 모델|All-country model|全国家モデル|全部国家模型|全部國家模型
기준월|Base month|基準月|基准月份|基準月份
예측 시점|Forecast horizon|予測時点|预测时间|預測時間
조절 조건|Scenario settings|調整条件|调整条件|調整條件
초기화|Reset|リセット|重置|重設
현재 유지|No change|現状維持|维持现状|維持現狀
기준값 유지|Fixed baseline|基準値を維持|维持基准值|維持基準值
성별·연령 구성, 기존 방문 추세와 소비 특성은 기준 자료를 사용합니다.|Demographics, visitor trends and spending profiles use baseline data.|性別・年齢構成、訪問動向、消費特性には基準データを使用します。|性别年龄构成、到访趋势与消费特征使用基准数据。|性別年齡組成、到訪趨勢與消費特徵使用基準資料。
예측 준비 중|Forecast coming soon|予測準備中|预测准备中|預測準備中
예측 결과|Forecast results|予測結果|预测结果|預測結果
국가별 예측 결과|Forecasts by country|国別予測結果|各国预测结果|各國預測結果
전체 국가|All countries|全国家|全部国家|全部國家
기준 대비 —|Change: —|基準比 —|相对基准 —|相對基準 —
기준 예측|Baseline forecast|基準予測|基准预测|基準預測
조건 변경 후|Scenario forecast|条件変更後|条件调整后|條件調整後
국가별 예측 비교|Country forecast comparison|国別予測比較|各国预测比较|各國預測比較
예상 변화|Expected change|予測変化|预计变化|預期變化
일본|Japan|日本|日本|日本
공휴일|Public holidays|祝日|公共假日|公共假日
전체|All|全体|全部|全部
공휴일 국가|Holiday country|祝日の国|假日国家|假日國家
전체: 미국·중국·일본·대만 공휴일|All: US, China, Japan and Taiwan holidays|全体：米国・中国・日本・台湾の祝日|全部：美国、中国、日本和台湾的公共假日|全部：美國、中國、日本及台灣的公共假日
대만|Taiwan|台湾|台湾|台灣
중국|China|中国|中国|中國
미국|United States|米国|美国|美國
종합|Overall|総合|综合|綜合
부산 전체|All Busan|釜山全体|釜山全域|釜山全域
명|visitors|人|人|人
건|events|件|项|項
원|KRW|ウォン|韩元|韓元
억원|KRW 100M|億ウォン|亿韩元|億韓元
인쇄 / PDF 저장|Print / Save PDF|印刷 / PDF保存|打印 / 保存PDF|列印 / 儲存PDF
리포트 조회 기간|Report period|レポート期間|报告查询期间|報告查詢期間
주요 지표|Key metrics|主要指標|主要指标|主要指標
누적 외국인 방문객 수|Cumulative international visits|累計外国人訪問者数|累计外国游客数|累計外國旅客數
누적 관광소비액|Total tourism spending|累計観光消費額|累计旅游消费额|累計旅遊消費額
방문당 관광소비액|Spending per visit|訪問当たり観光消費額|每次到访旅游消费额|每次到訪旅遊消費額
비교 자료 없음|Not comparable|比較データなし|无可比较数据|無可比較資料
핵심 요약|Key findings|主な結果|核心摘要|核心摘要
순위|Rank|順位|排名|排名
방문객 수|Visitors|訪問者数|游客数|旅客數
소비금액|Spending|消費額|消费金额|消費金額
비중|Share|割合|占比|占比
조회 기간에 데이터가 없습니다.|No data for this period.|指定期間のデータがありません。|查询期间无数据。|查詢期間無資料。
국가별 방문 순위|Visitor ranking by country|国別訪問ランキング|各国到访排名|各國到訪排名
국가별 소비 순위|Spending ranking by country|国別消費ランキング|各国消费排名|各國消費排名
방문 및 소비 상세 보기 →|View visit & spending details →|訪問・消費の詳細を見る →|查看到访与消费详情 →|查看到訪與消費詳情 →
monthYear|{{month}} / {{year}}|{{year}}年{{month}}月|{{year}}年{{month}}月|{{year}}年{{month}}月
monthNumber|{{month}}|{{month}}月|{{month}}月|{{month}}月
horizonMonths|In {{count}} months|{{count}}か月後|{{count}}个月后|{{count}}個月後
modelName|{{name}} model|{{name}}モデル|{{name}}模型|{{name}}模型
chartCount|{{name}} {{count}}|{{name}} {{count}}件|{{name}} {{count}}项|{{name}} {{count}}項
comparisonTitle|{{name}} visitor comparison|{{name}}の観光客数比較|{{name}}游客数量比较|{{name}}旅客人數比較
previousYear|{{label}}: previous year|{{label}} 前の年|{{label}} 上一年|{{label}} 上一年
nextYear|{{label}}: next year|{{label}} 次の年|{{label}} 下一年|{{label}} 下一年
selectMonth|{{label}}: select month|{{label}} 月を選択|{{label}} 选择月份|{{label}} 選擇月份
BUSAN TRANSIT PLANNER|Busan transit planner|釜山公共交通プランナー|釜山公共交通行程规划|釜山公共交通行程規劃
SUBWAY TIMETABLE + WALK ESTIMATES|Subway timetable + walking estimates|地下鉄時刻表＋徒歩時間の目安|地铁时刻表＋步行时间估算|地鐵時刻表＋步行時間估算
{{count}}일차|Day {{count}}|{{count}}日目|第{{count}}天|第{{count}}天
{{count}}일차 경유지로 추가|Add to Day {{count}}|{{count}}日目に追加|添加到第{{count}}天|新增至第{{count}}天
{{count}}일차에 추가|Add to Day {{count}}|{{count}}日目に追加|添加到第{{count}}天|新增至第{{count}}天
각 날짜의 출발지와 도착지 주소를 입력해 주세요.|Enter a start and destination address for every day.|各日の出発地と到着地の住所を入力してください。|请为每天输入出发地和目的地地址。|請為每天輸入出發地和目的地地址。
경유지를 추가했다면 각 장소의 체류 시간을 입력해 주세요.|Enter a visit duration for every stop you add.|経由地を追加した場合は、各場所の滞在時間を入力してください。|添加途经点后，请输入每个地点的停留时间。|新增途經點後，請輸入每個地點的停留時間。
거리 구간 추가|Add distance band|距離区分を追加|添加距离区间|新增距離區間
구간 삭제|Remove band|区分を削除|删除区间|刪除區間
날짜 삭제|Remove day|日程を削除|删除日期|刪除日期
날짜 추가|Add day|日程を追加|添加日期|新增日期
버스는 포함하지 않습니다. 도보 거리는 직선거리이며 경사와 실제 보행 경로를 반영하지 않습니다.|Buses are not included. Walking distances are straight-line estimates and do not reflect slopes or actual walking routes.|バスは含みません。徒歩距離は直線距離で、坂道や実際の歩行経路は反映しません。|不含公交。步行距离为直线估算，不反映坡度和实际步行路线。|不含公車。步行距離為直線估算，不反映坡度及實際步行路線。
도보 이동 약 {{count}}분 (추정)|Walk approx. {{count}} min (estimated)|徒歩 約{{count}}分（目安）|步行约{{count}}分钟（估算）|步行約{{count}}分鐘（估算）
지하철 탑승 구간|Subway ride sections|地下鉄の乗車区間|地铁乘车区间|地鐵乘車區間
예상 운행 시각|Estimated service times|運行時刻の目安|预计运行时刻|預計運行時刻
탑승 시간|Ride time|乗車時間|乘车时间|乘車時間
추정 시간|Estimated time|目安時間|估算时间|估算時間
열차 탑승 {{count}}분|Train ride {{count}} min|列車乗車 {{count}}分|列车乘坐{{count}}分钟|列車乘坐{{count}}分鐘
{{count}}정거장|{{count}} stops|{{count}}駅|{{count}}站|{{count}}站
승차 전 대기 {{count}}분|Wait before boarding {{count}} min|乗車前の待ち時間 {{count}}分|上车前等待{{count}}分钟|上車前等候{{count}}分鐘
저장된 지하철 시간표 기준: {{date}}. 실시간 운행 시각과 다를 수 있습니다.|Stored subway timetable as of {{date}}. Actual operating times may differ.|保存済み地下鉄時刻表の基準日：{{date}}。実際の運行時刻とは異なる場合があります。|地铁时刻表基准日期：{{date}}。可能与实际运行时刻不同。|地鐵時刻表基準日期：{{date}}。可能與實際運行時刻不同。
도보|Walking|徒歩|步行|步行
{{count}}분|{{count}} min|{{count}}分|{{count}}分钟|{{count}}分鐘
{{name}} 순서 변경|Reorder {{name}}|{{name}}の順序変更|调整{{name}}顺序|調整{{name}}順序
손잡이를 드래그하거나 방향키 위·아래로 순서를 변경하세요. Escape로 드래그를 취소합니다.|Drag the handle or use the up/down arrow keys to reorder. Press Escape to cancel dragging.|ハンドルをドラッグするか上下キーで順序を変更できます。Escapeでドラッグを中止します。|拖动手柄或使用上下方向键调整顺序，按Escape取消拖动。|拖曳把手或使用上下方向鍵調整順序，按Escape取消拖曳。
{{name}}: {{position}}번째로 이동했습니다.|{{name}} moved to position {{position}}.|{{name}}を{{position}}番目に移動しました。|{{name}}已移至第{{position}}位。|{{name}}已移至第{{position}}位。
추가 이동이 적은 순으로 추천합니다. 체류시간은 포함하며 운영 정보는 방문 전에 확인해 주세요.|Ranked by less added travel, including visit time. Check opening information before visiting.|追加移動が少ない順で、滞在時間も含めて提案します。訪問前に営業情報をご確認ください。|按新增交通时间从少到多推荐，已计入停留时间。到访前请确认营业信息。|按新增交通時間由少到多推薦，已計入停留時間。造訪前請確認營業資訊。
이동 시간 약 {{count}}분 단축|Travel time reduced by approx. {{count}} min|移動時間を約{{count}}分短縮|交通时间缩短约{{count}}分钟|交通時間縮短約{{count}}分鐘
추가 이동 약 {{count}}분|Approx. {{count}} min extra travel|追加移動 約{{count}}分|新增交通约{{count}}分钟|新增交通約{{count}}分鐘
추가 후 최종 도착 {{time}}|Final arrival with this stop: {{time}}|追加後の最終到着 {{time}}|添加后最终到达 {{time}}|加入後最終抵達 {{time}}
경유지 이름|Stop name|立ち寄り先の名前|途经点名称|途經點名稱
경유지 이름을 입력해 주세요.|Enter a stop name.|立ち寄り先の名前を入力してください。|请输入途经点名称。|請輸入途經點名稱。
경유지 주소 또는 장소 이름을 입력해 주세요.|Enter a stop address or place name.|立ち寄り先の住所または場所名を入力してください。|请输入途经点地址或地点名称。|請輸入途經點地址或地點名稱。
주소를 입력하면 위치를 다시 검색합니다.|Enter an address to search for the location again.|住所を入力すると場所を再検索します。|输入地址后将重新搜索位置。|輸入地址後會重新搜尋位置。
경유지 순서 및 삭제|Stop order and removal|立ち寄り先の順序と削除|途经点排序与删除|途經點排序及刪除
{{name}} 위로 이동|Move {{name}} up|{{name}}を上に移動|上移{{name}}|上移{{name}}
{{name}} 아래로 이동|Move {{name}} down|{{name}}を下に移動|下移{{name}}|下移{{name}}
위로|Up|上へ|上移|上移
아래로|Down|下へ|下移|下移
대중교통 이동 구간|Transit journey legs|公共交通の移動区間|公共交通行程区间|大眾運輸行程區間
버스 {{route}}|Bus {{route}}|バス {{route}}|公交 {{route}}|公車 {{route}}
예상 {{departure}} → {{arrival}}|Estimated {{departure}} → {{arrival}}|予定 {{departure}} → {{arrival}}|预计 {{departure}} → {{arrival}}|預計 {{departure}} → {{arrival}}
약 {{count}}분 (추정)|Approx. {{count}} min (estimated)|約{{count}}分（目安）|约{{count}}分钟（估算）|約{{count}}分鐘（估算）
탑승 전 대기 약 {{count}}분|Approx. {{count}} min wait before boarding|乗車前の待ち時間 約{{count}}分|上车前约{{count}}分钟等待|上車前約{{count}}分鐘等待
TRANSIT ITINERARY OVERVIEW|TRANSIT ITINERARY OVERVIEW|公共交通の旅程|公共交通行程概览|大眾運輸行程概覽
부산 버스 노선과 지하철 시간표를 비교합니다. 버스 운행·대기 시간은 추정값이며 실시간 도착정보는 반영하지 않습니다.|Compares Busan bus routes and subway timetables. Bus travel and waiting times are estimates; live arrivals are not included.|釜山のバス路線と地下鉄時刻表を比較します。バスの運行・待ち時間は目安で、リアルタイム到着情報は反映しません。|比较釜山公交线路与地铁时刻表。公交运行和等待时间为估算，不含实时到站信息。|比較釜山公車路線與地鐵時刻表。公車行駛及等候時間為估算，不含即時到站資訊。
버스 시각은 배차간격과 이동거리로 추정합니다. 도보는 직선거리 기준이며 실제 보행 경로와 경사를 반영하지 않습니다.|Bus times are estimated from headways and travel distances. Walking uses straight-line distances without actual paths or slopes.|バス時刻は運行間隔と移動距離から推定します。徒歩は直線距離で、実際の経路や坂道は反映しません。|公交时刻按发车间隔和距离估算。步行为直线距离，不反映实际路线及坡度。|公車時刻按班距及距離估算。步行為直線距離，不反映實際路線及坡度。
버스 노선 데이터가 없거나 오래되어 현재 결과는 지하철과 도보만 고려했습니다.|Bus route data is missing or outdated; these results consider subway and walking only.|バス路線データが未取得または古いため、この結果は地下鉄と徒歩のみです。|公交线路数据缺失或过期，当前结果仅考虑地铁和步行。|公車路線資料缺失或過期，目前結果僅考慮地鐵及步行。
운행 정보가 부족한 일부 버스 노선은 경로 계산에서 제외됩니다.|Some bus routes with insufficient operating data are excluded.|運行情報が不足する一部のバス路線は検索対象外です。|部分运行信息不足的公交线路不参与计算。|部分運行資訊不足的公車路線不參與計算。
대중교통 일정|Transit itinerary|公共交通の旅程|公共交通行程|公共交通行程
대중교통 일정 계산|Plan transit itinerary|公共交通の旅程を計算|计算公共交通行程|計算公共交通行程
대중교통 일정을 계산하지 못했습니다.|Could not calculate the transit itinerary.|公共交通の旅程を計算できませんでした。|无法计算公共交通行程。|無法計算公共交通行程。
대중교통으로 일정 짜기|Plan a transit itinerary|公共交通で旅程を作成|规划公共交通行程|規劃公共交通行程
도보 분은 입력한 거리별 추정값이며, 버스 경로와 실시간 운행 정보는 포함하지 않습니다.|Walking times are estimates based on your distance bands. Bus routes and live service data are not included.|徒歩時間は入力した距離区分による目安です。バス経路とリアルタイム運行情報は含まれません。|步行时间是按所填距离区间估算的，不包含公交路线和实时运行信息。|步行時間是按所填距離區間估算，不包含公車路線和即時營運資訊。
도착 희망 시각|Desired arrival time|到着希望時刻|希望到达时间|希望抵達時間
도착 위치 주소|Destination address|到着地の住所|目的地地址|目的地地址
운행 요일 시간표|Service-day timetable|運行曜日の時刻表|运行日时刻表|營運日時刻表
주소 검색 결과 확인|Review resolved addresses|住所の検索結果を確認|查看地址解析结果|檢視地址解析結果
일정 순서별 장소|Places in itinerary order|旅程順のスポット|按行程顺序排列的地点|依行程順序排列的地點
장소 정보 열기: {{name}}|Open details for {{name}}|{{name}}の詳細を開く|查看{{name}}的详情|查看{{name}}的詳細資訊
가까운 지하철역|Nearest subway station|最寄りの地下鉄駅|最近的地铁站|最近的地鐵站
{{line}}호선|Line {{line}}|{{line}}号線|{{line}}号线|{{line}}號線
직선거리 약 {{count}}m|About {{count}}m straight-line distance|直線距離で約{{count}}m|直线距离约{{count}}米|直線距離約{{count}}公尺
상세 위치 정보를 찾지 못했습니다.|No additional location details found.|追加の位置情報が見つかりません。|未找到其他地点信息。|找不到其他地點資訊。
주소 위치 검색: OpenStreetMap contributors|Address lookup: OpenStreetMap contributors|住所検索：OpenStreetMap contributors|地址搜索：OpenStreetMap contributors|地址搜尋：OpenStreetMap contributors
주소로 경유지 직접 추가|Add a stop by address|住所で経由地を追加|按地址添加途经点|按地址新增途經點
장소 이름 또는 주소로 경유지 추가|Add a stop by place name or address|場所名または住所で経由地を追加|通过地点名称或地址添加途经点|透過地點名稱或地址新增途經點
장소 이름 또는 주소|Place name or address|場所名または住所|地点名称或地址|地點名稱或地址
예: 감천문화마을 또는 부산 사하구 감내2로 203|e.g. Gamcheon Culture Village or 203, Gamnae 2-ro, Saha-gu, Busan|例：甘川文化村、釜山広域市沙下区甘内2路203|例如：甘川文化村或釜山沙下区甘内2路203号|例如：甘川文化村或釜山沙下區甘內2路203號
지하철 운행 시각을 사용하고, 역과 장소 사이 도보 시간은 거리별 추정값을 적용합니다.|Uses scheduled subway times and your distance-based walking estimates.|地下鉄の時刻表を使い、駅と場所の間の徒歩時間は距離別の目安を適用します。|使用地铁时刻表，车站与地点之间的步行时间按距离估算。|使用地鐵時刻表，車站與地點之間的步行時間按距離估算。
직선거리 구간에 적용할 추정 시간입니다. 열차 운행 시간과 별도로 조정할 수 있습니다.|Estimated time by straight-line distance band. Adjust separately from train times.|直線距離の区分に適用する目安です。列車の運行時間とは別に調整できます。|按直线距离区间估算的时间，可与列车运行时间分开调整。|按直線距離區間估算的時間，可與列車運行時間分開調整。
체류 분|Visit minutes|滞在時間（分）|停留时间（分钟）|停留時間（分鐘）
최대 거리 (m)|Maximum distance (m)|最大距離（m）|最大距离（米）|最大距離（公尺）
추가할 날짜|Day to add to|追加する日|添加到日期|新增至日期
추정 분|Estimated minutes|目安時間（分）|估算分钟|估算分鐘
출발 시각|Departure time|出発時刻|出发时间|出發時間
출발 위치 주소|Starting address|出発地の住所|出发地地址|出發地地址
각 날짜의 출발지와 도착지 주소를 입력해 주세요.|Enter a start and destination address for every day.|各日の出発地と到着地の住所を入力してください。|请为每天输入出发地和目的地地址。|請為每天輸入出發地和目的地地址。
경유지를 넣을 날짜|Day for this stop|経由地を追加する日|途经点日期|途經點日期
위치: 테마 코스 자료|Location: themed course data|位置情報：テーマコース資料|位置：主题路线资料|位置：主題路線資料
위치: 관광지 목록 보완|Location supplemented from attraction list|位置情報：観光地一覧で補完|位置：由景点列表补充|位置：由景點清單補充
주소 확인 필요|Location needs verification|位置情報の確認が必要|需要确认地址|需要確認地址
희망 시각 도착 가능|Arrives by desired time|希望時刻までに到着|可在希望时间前到达|可於希望時間前抵達
희망 시각보다 늦게 도착|Arrives after desired time|希望時刻より遅れて到着|晚于希望时间到达|晚於希望時間抵達
도착 {{time}}|Arrival {{time}}|到着 {{time}}|到达 {{time}}|抵達 {{time}}
열차 {{train}}|Train {{train}}|列車 {{train}}|列车 {{train}}|列車 {{train}}
m · 약 {{count}}분|m · approx. {{count}} min|m · 約{{count}}分|米 · 约{{count}}分钟|公尺 · 約{{count}}分鐘
환승 도보|Transfer walk|乗換徒歩|换乘步行|轉乘步行
환승 구간 이동 추정값|Transfer walking estimate|乗換区間の徒歩目安|换乘区间步行估算|轉乘區間步行估算
출발지 인근역|Station near start|出発地付近の駅|出发地附近车站|出發地附近車站
도착지 인근역|Station near destination|到着地付近の駅|目的地附近车站|目的地附近車站
m · 열차 {{time}} 출발|m · train departs {{time}}|m · {{time}}発|米 · 列车 {{time}} 发车|公尺 · 列車 {{time}} 發車
m · 열차 {{time}} 도착|m · train arrives {{time}}|m · {{time}}着|米 · 列车 {{time}} 到达|公尺 · 列車 {{time}} 抵達
{{line}}호선에서 {{nextLine}}호선으로 환승|Transfer from Line {{line}} to Line {{nextLine}}|{{line}}号線から{{nextLine}}号線へ乗換|从{{line}}号线换乘至{{nextLine}}号线|從{{line}}號線轉乘至{{nextLine}}號線
환승 이동 약 {{count}}분|Transfer walk approx. {{count}} min|乗換徒歩 約{{count}}分|换乘步行约{{count}}分钟|轉乘步行約{{count}}分鐘
경유지를 추가해 볼까요?|Add an optional stop?|経由地を追加しますか？|要添加途经点吗？|要新增途經點嗎？
도착 희망 시각까지 약 {{count}}분 여유가 있습니다. 이동 시간 기준으로 가능한 테마 코스 후보입니다. 체류 시간과 운영 정보를 확인해 주세요.|About {{count}} minutes remain before your desired arrival time. These themed course options fit by transit time; check visit duration and operating hours.|到着希望時刻まで約{{count}}分あります。移動時間上可能なテーマコース候補です。滞在時間と営業時間を確認してください。|距离希望到达时间约有{{count}}分钟。按交通时间可行的主题路线候选，请确认停留时间和开放时间。|距離希望抵達時間約有{{count}}分鐘。依交通時間可行的主題路線候選，請確認停留時間與開放時間。
도착 희망 시각까지 약 {{count}}분 여유가 있습니다. 가능한 테마 코스 후보가 없어 관광지 목록에서 이동 시간이 맞는 장소를 골랐습니다. 체류 시간은 별도로 확인해 주세요.|About {{count}} minutes remain before your desired arrival time. No feasible themed course was found, so attractions with transit times that fit are shown. Check visit duration separately.|到着希望時刻まで約{{count}}分あります。可能なテーマコース候補がないため、移動時間が合う観光地を選びました。滞在時間は別途確認してください。|距离希望到达时间约有{{count}}分钟。没有可行的主题路线候选，因此选择交通时间合适的景点。请另行确认停留时间。|距離希望抵達時間約有{{count}}分鐘。沒有可行的主題路線候選，因此選擇交通時間合適的景點。請另行確認停留時間。
남는 시간 경유지 추천|Stop suggestions for available time|空き時間の経由地候補|空余时间途经点推荐|空檔時間途經點推薦
추천 출처: 테마 코스|Source: themed courses|おすすめ：テーマコース|推荐来源：主题路线|推薦來源：主題路線
추천 출처: 관광지 목록|Source: attraction list|おすすめ：観光地一覧|推荐来源：景点列表|推薦來源：景點清單
경유지로 추가|Add as a stop|経由地に追加|添加为途经点|新增為途經點
환승 구간|Transfer segments|乗換区間|换乘区间|轉乘區間
SUBWAY SCHEDULE OVERVIEW|SUBWAY SCHEDULE OVERVIEW|地下鉄時刻表の概要|地铁时刻表概览|地鐵時刻表概覽
역까지·역에서·환승 이동 시간 추정값|Estimated travel times to/from stations and for transfers|駅まで・駅から・乗換の移動時間の目安|到车站、离开车站及换乘的时间估算|往返車站及轉乘的時間估算
직선거리 구간별로 설정한 임의의 이동 시간을 출발지에서 역까지, 역에서 목적지까지, 환승 구간에 적용해 계산에 포함합니다. 도착 시각과 남는 시간은 추정 결과입니다.|User-set time estimates by straight-line distance are included for access to stations, travel from stations to destinations, and transfers. Arrival time and remaining time are estimates.|直線距離区分ごとに設定した目安時間を駅まで、駅から目的地まで、乗換区間に適用して計算します。到着時刻と空き時間は推定結果です。|按直线距离区间设置的时间估算会计入前往车站、车站至目的地和换乘路段。到达时间和剩余时间均为估算值。|依直線距離區間設定的時間估算會計入前往車站、車站至目的地及轉乘路段。抵達時間與剩餘時間皆為估算值。
희망 시각 안에 도착할 것으로 추정|Estimated to arrive by the desired time|希望時刻までに到着する見込み|预计可在希望时间前到达|預計可在希望時間前抵達
희망 시각보다 늦게 도착할 것으로 추정|Estimated to arrive after the desired time|希望時刻より遅れて到着する見込み|预计晚于希望时间到达|預計晚於希望時間抵達
봄|Spring|春|春季|春季
여름|Summer|夏|夏季|夏季
가을|Autumn|秋|秋季|秋季
겨울|Winter|冬|冬季|冬季
계절 정보 없음|Season unavailable|季節情報なし|无季节信息|無季節資訊
일정 날짜 기준 계절|Season based on itinerary date|日程日付の季節|按行程日期确定季节|依行程日期判斷季節
입력한 여행 날짜의 계절에 어울리는 코스를 먼저 추천합니다.|Courses with clues matching the season of your travel date appear first.|旅行日の季節に合う手がかりのあるコースを優先しておすすめします。|优先推荐与旅行日期季节线索相符的路线。|優先推薦與旅行日期季節線索相符的路線。
출발일자|Departure date|出発日|出发日期|出發日期
도착일자|Arrival date|到着日|到达日期|抵達日期
이동 시간 포함 · 장소 좌표 기반 도보 추정|Travel time included · walking estimate based on place coordinates|移動時間を含む・場所の座標に基づく徒歩推定|包含交通时间 · 根据地点坐标估算步行时间|包含移動時間 · 依地點座標估算步行時間
이동 {{count}}분|Travel {{count}} min|移動 {{count}}分|交通 {{count}}分钟|移動 {{count}}分鐘
이동 시간 확인 필요|Travel time needs confirmation|移動時間の確認が必要|需要确认交通时间|需要確認移動時間
예상 종료 {{time}}|Estimated finish {{time}}|終了予定 {{time}}|预计结束 {{time}}|預計結束 {{time}}
이동 시간은 좌표 기반 도보 추정이며, 첫 장소까지의 이동은 포함하지 않습니다.|Travel time is estimated walking time based on coordinates; travel to the first place is excluded.|移動時間は座標に基づく徒歩推定で、最初の場所までの移動は含まれません。|交通时间按坐标估算步行时间，不包含前往第一个地点的时间。|移動時間依座標估算步行時間，不包含前往第一個地點的時間。
관광지 1곳 코스|Courses with 1 attraction|観光地が1か所のコース|包含1个景点的路线|包含1個景點的路線
관광지 2곳 이상 코스|Courses with 2 or more attractions|観光地が2か所以上のコース|包含2个或更多景点的路线|包含2個或以上景點的路線
자세한 정보 보기|View details|詳細を見る|查看详情|查看詳情
자세한 정보 접기|Hide details|詳細を閉じる|收起详情|收起詳情
코스 상세 정보|Course details|コース詳細|路线详情|路線詳情
관광지 {{count}}곳|{{count}} attractions|観光地{{count}}か所|{{count}}个景点|{{count}}個景點
코스 유형|Course type|コースの種類|路线类型|路線類型
단일 코스|Single course|単一コース|单景点路线|單一景點路線
복합 코스|Multi-stop course|複数スポットのコース|多景点路线|多景點路線
복합 코스 목록|Multi-attraction courses|複数スポットのコース|多景点路线|多景點路線
일정 페이지|Itinerary pages|日程ページ|行程分页|行程分頁
이전|Previous|前へ|上一页|上一頁
다음|Next|次へ|下一页|下一頁
예상 도착 {{time}}|Estimated arrival {{time}}|到着見込み {{time}}|预计到达 {{time}}|預計抵達 {{time}}
열차 {{time}} 출발|Train departs {{time}}|列車 {{time}}発|列车 {{time}}发车|列車 {{time}}發車
열차 {{time}} 도착|Train arrives {{time}}|列車 {{time}}着|列车 {{time}}到达|列車 {{time}}抵達
역까지 약 {{count}}분 (추정)|About {{count}} min to station (estimate)|駅まで約{{count}}分（推定）|到车站约{{count}}分钟（估算）|到車站約{{count}}分鐘（估算）
목적지까지 약 {{count}}분 (추정)|About {{count}} min to destination (estimate)|目的地まで約{{count}}分（推定）|到目的地约{{count}}分钟（估算）|到目的地約{{count}}分鐘（估算）
테마 코스 일정|Themed course itinerary|テーマコースの日程|主题路线行程|主題路線行程
대중교통 운행 시간표를 사용하지 않고 체류 시간만으로 일정을 계산합니다.|Calculates the schedule from visit durations without using transit timetables.|公共交通の時刻表を使わず、滞在時間のみで日程を計算します。|不使用公共交通时刻表，仅按停留时间计算行程。|不使用大眾運輸時刻表，僅依停留時間計算行程。
테마 일정 계산|Calculate themed itinerary|テーマ日程を計算|计算主题行程|計算主題行程
테마 코스에 경유지를 추가해 주세요.|Add a stop to the themed course.|テーマコースに立ち寄り先を追加してください。|请为主题路线添加途经点。|請為主題路線新增途經點。
체류 시간을 줄이거나 도착 희망 시각을 늦춰 주세요.|Reduce visit durations or set a later arrival time.|滞在時間を短くするか、到着希望時刻を遅くしてください。|请缩短停留时间或延后希望到达时间。|請縮短停留時間或延後希望抵達時間。
계산한 테마 일정|Calculated themed itinerary|計算したテーマ日程|计算的主题行程|計算的主題行程
체류 시간 기준 종료 {{time}}|Finishes at {{time}} based on visit durations|滞在時間基準の終了 {{time}}|按停留时间计算结束于 {{time}}|依停留時間計算結束於 {{time}}
체류 {{count}}분|Visit {{count}} min|滞在 {{count}}分|停留 {{count}}分钟|停留 {{count}}分鐘
이동 시간은 포함하지 않았습니다. 실제 이동 시간과 장소 운영 정보를 확인해 주세요.|Travel time is not included. Check actual travel times and venue hours.|移動時間は含まれていません。実際の移動時間と施設の営業時間をご確認ください。|未包含交通时间，请确认实际交通时间和场所开放时间。|未包含交通時間，請確認實際交通時間與場所營業資訊。`.split("\n").map((line) => line.split("|")).concat(aboutMessages, statusMessages, geoMessages, welcomeGuideMessages, reportMessages);
