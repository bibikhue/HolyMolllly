import { aboutMessages } from "./aboutMessages.js";
import { statusMessages } from "./statusMessages.js";
import { geoMessages } from "./geoMessages.js";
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
분석 범위 안내|Analysis Scope|分析範囲のご案内|分析范围说明|分析範圍說明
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
행사 일정 연동을 준비 중입니다. 달력의 배경은 선택한 알림 기간입니다.|Event integration is coming soon. Shading indicates your selected period.|イベント連携は準備中です。背景色は選択した通知期間です。|活动日程接入准备中，背景色表示所选提醒期间。|活動日程串接準備中，背景色表示所選通知期間。
발송 요일|Delivery days|配信曜日|发送星期|寄送星期
발송 시간|Delivery time|配信時刻|发送时间|寄送時間
한국 시간 기준|Korea Standard Time|韓国標準時|韩国标准时间|韓國標準時間
이메일|Email|メール|电子邮箱|電子郵件
이메일 주소를 입력해 주세요|Enter your email address|メールアドレスを入力してください|请输入邮箱地址|請輸入電子郵件地址
알림 등록|Subscribe|通知を登録|订阅提醒|訂閱通知
알림 해지|Unsubscribe|通知を解除|取消订阅|取消訂閱
테스트 전송|Send test|テスト送信|发送测试邮件|寄送測試郵件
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
selectMonth|{{label}}: select month|{{label}} 月を選択|{{label}} 选择月份|{{label}} 選擇月份`.split("\n").map((line) => line.split("|")).concat(aboutMessages, statusMessages, geoMessages);
