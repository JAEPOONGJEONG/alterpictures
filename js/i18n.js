/* AlterPictures 홈페이지 언어 전환 (한국어 · English · 日本語 · 中文)
   한국어 원문은 각 HTML에 있고, 여기에는 다른 언어 번역과 전환 동작이 있습니다. */
(function () {
  "use strict";
  var DICT = {
 "ko": {
  "common.dot_n": "{n}번째 보기",
  "form.msg_agree": "개인정보 수집 및 이용에 동의해 주세요.",
  "form.msg_email": "이메일 주소를 확인해 주세요.",
  "form.msg_required": "필수 항목을 확인해 주세요.",
  "form.msg_mailto": "메일 프로그램이 열리면 보내기를 눌러 주세요. 열리지 않으면 {email}으로 직접 보내 주세요.",
  "form.msg_sending": "보내는 중입니다…",
  "form.msg_fail": "전송에 실패했습니다. {email}으로 직접 보내 주세요."
 },
 "en": {
  "common.nav_home_aria": "Alter Pictures home",
  "common.nav_menu_open": "Open menu",
  "common.lang_button": "Language",
  "common.footer_privacy": "Privacy Policy",
  "common.to_top": "Back to top",
  "common.prev": "Previous",
  "common.next": "Next",
  "common.dot_n": "Go to slide {n}",
  "common.close": "Close",
  "index.meta_desc": "Alter Pictures – DIT, Editing, Storyboards & Webtoons, Production, DI Color Grading, CG/VFX, Corporate Video, Screening Room Rental",
  "index.og_desc": "Alter Pictures is a production and post-production studio covering everything from on-set data management to editing, DI color grading, CG/VFX and DCP mastering.",
  "index.hero_aria": "Featured image",
  "index.sw_aria": "Software",
  "index.sw_label": "SOFTWARE · FREE BETA",
  "index.sw_desc": "A macOS app that reads camera original clips and generates reports for editorial and post-production.",
  "index.sw_btn": "Learn more",
  "index.portfolio_sub": "What We Do",
  "index.dit_lead": "Our experienced data wranglers safely offload, back up and manage camera media on set. <br>We also manage timecode generators, sync production sound and transcode editorial media, so post-production runs smoothly.",
  "index.dit_aria": "DIT credits",
  "index.dit_alt": "DIT credits",
  "index.edit_title": "EDIT",
  "index.edit_lead": "Drawing on years of experience, we shape the footage into a cut with the pacing and rhythm each project needs.",
  "index.edit_aria": "Editing credits",
  "index.edit_alt": "Editing credits",
  "index.sb_lead": "We create storyboards for feature films, drama series and all kinds of video content. <br>We also produce animation-based webtoons.",
  "index.sb_aria": "Storyboard credits",
  "index.sb_alt": "Storyboard credits",
  "index.prod_lead": "We aim for the best possible set. <br>We create an environment where the crew can focus on the shoot, <br>and run production that raises the quality of every project.",
  "index.prod_aria": "Production credits",
  "index.prod_alt": "Production credits",
  "index.di_iframe_title": "DI color grading reel",
  "index.vfx_lead": "Our VFX Supervisor oversees every stage from pre-production through post-production to deliver high-quality results, <br>while our VFX Producer keeps the schedule on track for on-time delivery.",
  "index.vfx_aria": "CG / VFX credits",
  "index.vfx_alt": "CG / VFX credits",
  "index.promo_title": "Corporate Video",
  "index.promo_lead": "We handle corporate videos in-house, from concept through production.",
  "index.cap_1": "2022 Incheon Metaverse",
  "index.cap_2": "2022 OMG Workshop",
  "index.cap_5": "[Hanson Porto Sofa] Finally Learning to Rest My Way",
  "index.cap_6": "[Hanson Porto Sofa] Comfort I Can't Give Up",
  "index.cap_7": "[CJ Freshway] Hustling Office Workers Need Agent Fresh",
  "index.cap_8": "[CJ Freshway] Busy Business Owners Who Need to Be in Ten Places at Once Need Agent Fresh",
  "index.screening_title": "Screening Room Rental",
  "index.screening_lead": "Our screening room, equipped with a BARCO cinema projector, is available for rental. <br>We also provide DI color grading and DCP mastering for films and video content.",
  "index.screening_alt": "Alter Pictures screening room",
  "index.about_lead": "Not tied to any single platform, Alter Pictures draws on experience from both set and post to find the right solution for every project.",
  "index.contact_lead": "Send us your request for a quote and we will get back to you shortly.",
  "index.contact_info_title": "Contact",
  "index.address": "1406, Building A, Woolim Lions Valley, <br>149 Yangpyeong-ro, Yeongdeungpo-gu, Seoul",
  "index.f_field": "Service",
  "index.f_select": "Please select",
  "index.f_opt_dit": "DIT (On-set Data Management)",
  "index.f_opt_sb": "Storyboard (Storyboards & Webtoons)",
  "index.f_opt_prod": "Production (On-set Production)",
  "index.f_opt_cg": "CG (Computer Graphics)",
  "index.f_opt_vfx": "VFX (Visual Effects)",
  "index.f_opt_di": "DI (Color Grading)",
  "index.f_opt_promo": "Corporate Video",
  "index.f_desc": "Project description",
  "index.f_budget": "Budget",
  "index.f_budget_1": "Under KRW 7 million",
  "index.f_budget_2": "KRW 10 million or more",
  "index.f_budget_3": "KRW 50 million or more",
  "index.f_period": "Preferred schedule",
  "index.f_period_hint": "Please let us know your preferred delivery date.",
  "index.f_name": "Contact name",
  "index.f_email": "Contact email",
  "index.f_phone": "Contact phone",
  "index.f_privacy_title": "Consent to Collection and Use of Personal Information",
  "index.f_privacy_text": "We collect the contact's name, email and phone number to respond to your inquiry, and delete them without delay once the inquiry has been handled. For details, see our <a href=\"privacy/\">Privacy Policy</a>.",
  "index.f_submit": "Send inquiry",
  "index.f_done": "Your inquiry has been received. We will be in touch shortly.",
  "index.map_title": "Map and directions",
  "form.email_id_ph": "Username",
  "form.email_id_aria": "Email username",
  "form.email_domain_ph": "Enter domain",
  "form.email_domain_aria": "Email domain",
  "form.email_select_aria": "Select email domain",
  "form.email_direct": "Enter manually",
  "form.agree": "I agree to the collection and use of my personal information.",
  "form.msg_agree": "Please agree to the collection and use of your personal information.",
  "form.msg_email": "Please check your email address.",
  "form.msg_required": "Please fill in all required fields.",
  "form.msg_mailto": "When your email app opens, please click Send. If it doesn't open, please email us directly at {email}.",
  "form.msg_sending": "Sending…",
  "form.msg_fail": "Sending failed. Please email us directly at {email}.",
  "sw.title": "Software · Alter Pictures",
  "sw.meta_desc": "AlterPictures Metadata Extractor download · License request",
  "sw.lead": "A tool we built and refined while working as DITs on set. Free to download.",
  "sw.icon_alt": "Metadata Extractor app icon",
  "sw.ver": "Version 2.8 · macOS 10.15 (Catalina) or later",
  "sw.about": "Reads camera original clips and generates a Metadata CSV plus Clips Report, Thumbnails Report and Data Sheet PDFs.<br>Thumbnail frame grabs can be output with a LUT applied per camera model.",
  "sw.beta": "Version 2.x is a free beta; paid licensing begins with version 3.0. Please send bug reports and feedback to <a href=\"mailto:alterpictures@naver.com\">alterpictures@naver.com</a>. Thank you.",
  "sw.req": "macOS 10.15 (Catalina) or later · Apple Silicon / Intel",
  "sw.trial": "All features are free to use for 5 days (120 hours) after installation. To keep using the app, please submit the license request form. License keys are provided free of charge during the beta.",
  "sw.dl": "Download (DMG · 63MB)",
  "sw.prev_link": "Previous versions · Release notes",
  "sw.install_title": "Installation",
  "sw.install_1": "Open the DMG and double-click <b>AlterPictures Metadata Extractor 설치</b> (Installer).",
  "sw.install_2": "When installation is complete, launch <b>Metadata Extractor</b> from the Applications folder.",
  "sw.warn_title": "If you see an “unidentified developer” warning the first time you open it",
  "sw.warn_1": "<b>macOS 13 Ventura or later</b>: Go to <b>System Settings &gt; Privacy &amp; Security</b> and click <b>“Open Anyway”</b> for the app.",
  "sw.warn_2": "<b>macOS 10.15 Catalina – 12 Monterey</b>: <b>Right-click (Control-click) the installer → Open</b>, then click <b>Open</b> in the dialog that appears. If there is no Open button, go to <b>System Preferences &gt; Security &amp; Privacy &gt; General</b> and click <b>“Open Anyway”</b> at the bottom.",
  "sw.warn_foot": "This message appears because the app is not signed with an Apple Developer ID. Once you open it the first time, it will launch normally from then on.",
  "sw.form_title": "License Request",
  "sw.f_name": "Name",
  "sw.f_company": "Company / Organization",
  "sw.f_email": "Email",
  "sw.f_email_hint": "Your license key will be sent to this address.",
  "sw.f_phone": "Phone",
  "sw.f_devices": "Number of computers",
  "sw.f_select": "Please select",
  "sw.f_dev_1": "1",
  "sw.f_dev_2": "2",
  "sw.f_dev_3": "3 or more",
  "sw.f_memo": "Notes",
  "sw.f_privacy_title": "Consent to Collection and Use of Personal Information",
  "sw.f_privacy_text": "We collect your name, email and phone number to issue your license and contact you about it, and delete them without delay once they are no longer needed for license management. For details, see our <a href=\"../privacy/\">Privacy Policy</a>.",
  "sw.refund_title": "Cancellation & Refund Policy",
  "sw.refund_text": "<b>A free 5-day trial is available after installation.</b> Due to the nature of digital content, <b>orders cannot be cancelled once a license key has been registered in the app</b>; before registration, you may cancel within 7 days of purchase.<br><b>If the app does not work as described for its main features</b>, you may request a refund within 30 days of purchase. For details, see Articles 6 and 9 of the License Agreement.",
  "sw.f_submit": "Request License",
  "sw.f_done": "Your license request has been received. Once reviewed, we will send your license key to the email address you provided.",
  "sw.rel_lead": "Since its first public release as version 2.4, we have kept refining the app based on feedback from the field. All previous versions remain available for download.",
  "sw.rel_latest": "Latest",
  "sw.rel_first": "First Release",
  "sw.rel_dl": "Download DMG",
  "sw.rel_req_1015": "macOS 10.15 or later · 63MB",
  "sw.rel_req_11": "macOS 11 or later · 63MB",
  "sw.r28_1": "Choose file grouping for each output: one file for all rolls · one file per camera · one file per roll",
  "sw.r28_2": "Read only newly added rolls and append them to existing results",
  "sw.r28_3": "Output preview: check a page of the output instantly (before/after LUT comparison)",
  "sw.r27_1": "Data Sheet fields aligned with Clips and Thumbnails Reports",
  "sw.r27_2": "License window: press Enter to register · supports registering a second full license key with the same email",
  "sw.r27_3": "Registered computers now shown by model name, e.g. ‘MacBook Pro (16-inch, 2021)’",
  "sw.r27_4": "License Agreement revised",
  "sw.r26_1": "Installation and launch supported from macOS 10.15 Catalina",
  "sw.r26_2": "Installer instructions improved",
  "sw.r25_1": "Combined Clips and Thumbnails Reports now start each new roll on a new page",
  "sw.r25_2": "Consistent camera naming (e.g. ARRI ALEXA 35)",
  "sw.r25_3": "Fixed an issue where the screen kept loading after license registration",
  "sw.r24_1": "First public release on our website",
  "sw.r24_2": "Metadata CSV · Clips Report · Thumbnails Report · Data Sheet PDF output",
  "sw.r24_3": "Thumbnail frame grabs with LUT applied per camera model",
  "sw.r24_4": "5-day free trial · License registration",
  "sw.rel_foot": "Please use a previous version only if you run into problems with the latest one. Full license keys also work with previous versions.",
  "privacy.title": "Privacy Policy · Alter Pictures",
  "privacy.meta_desc": "AlterPictures Privacy Policy (Website · Metadata Extractor License Server)",
  "privacy.lead": "Privacy Policy"
 },
 "ja": {
  "common.nav_home_aria": "Alter Pictures トップページ",
  "common.nav_menu_open": "メニューを開く",
  "common.lang_button": "言語",
  "common.footer_privacy": "個人情報保護方針",
  "common.to_top": "ページの先頭へ",
  "common.prev": "前へ",
  "common.next": "次へ",
  "common.dot_n": "{n}枚目を表示",
  "common.close": "閉じる",
  "index.meta_desc": "Alter Pictures(オルターピクチャーズ) - DIT、編集、絵コンテ・Webtoon、プロダクション、DIカラーグレーディング、CG/VFX、企業PR映像、試写室レンタル",
  "index.og_desc": "撮影現場のデータ管理から編集、DIカラーグレーディング、CG/VFX、DCP作成まで手がける映像制作・ポストプロダクションスタジオ、Alter Picturesです。",
  "index.hero_aria": "メインビジュアル",
  "index.sw_aria": "Software のご紹介",
  "index.sw_label": "SOFTWARE · 無料ベータ版",
  "index.sw_desc": "撮影素材のクリップを読み込み、編集室・ポスプロ向けのレポートを作成する macOS アプリ",
  "index.sw_btn": "詳しく見る",
  "index.portfolio_sub": "事業内容",
  "index.dit_lead": "現場経験豊富な専任のデータマネージャーが、撮影データを安全にバックアップ・管理します。<br>さらにタイムコードジェネレーターの管理、同録音声とのシンク合わせ、編集用素材への変換まで行い、ポスプロ作業がスムーズに進むようサポートします。",
  "index.dit_aria": "DIT 担当作品",
  "index.dit_alt": "DIT 参加作品",
  "index.edit_title": "編集 EDIT",
  "index.edit_lead": "長年の経験をもとに、撮影素材に作品の呼吸とリズムを吹き込む編集を行います。",
  "index.edit_aria": "編集 担当作品",
  "index.edit_alt": "編集 参加作品",
  "index.sb_lead": "映画・ドラマなど、さまざまな映像の絵コンテ(ストーリーボード)を制作します。<br>アニメーションをベースにした Webtoon(縦読み漫画)制作も手がけています。",
  "index.sb_aria": "絵コンテ 担当作品",
  "index.sb_alt": "絵コンテ 参加作品",
  "index.prod_lead": "最高の現場を目指しています。<br>スタッフが撮影に集中できる環境を整え、<br>作品の完成度を高める現場制作(プロダクション)を行います。",
  "index.prod_aria": "プロダクション 担当作品",
  "index.prod_alt": "プロダクション 参加作品",
  "index.di_iframe_title": "DIカラーグレーディング映像",
  "index.vfx_lead": "VFXスーパーバイザーがプリプロダクションからポストプロダクションまで全工程を自ら担当し、完成度の高い映像に仕上げます。<br>VFXプロデューサーが確実なスケジュール管理を行い、納期どおりに納品します。",
  "index.vfx_aria": "CG / VFX 担当作品",
  "index.vfx_alt": "CG / VFX 参加作品",
  "index.promo_title": "企業PR映像",
  "index.promo_lead": "企業PR映像を、企画から制作まで一貫して手がけます。",
  "index.cap_1": "2022年 仁川メタバース",
  "index.cap_2": "2022年 OMG ワークショップ",
  "index.cap_5": "[Hanson ポルト ソファ] 自分だけのくつろぎを知りはじめた私",
  "index.cap_6": "[Hanson ポルト ソファ] 譲れない心地よさ",
  "index.cap_7": "[CJ FRESHWAY] 毎日を全力で生きる会社員には、エージェント・フレッシュが必要",
  "index.cap_8": "[CJ FRESHWAY] 体がいくつあっても足りないオーナーさんには、エージェント・フレッシュが必要",
  "index.screening_title": "試写室レンタル",
  "index.screening_lead": "BARCO シネマプロジェクターを備えた Alter Pictures の試写室をレンタルいたします。<br>映画・映像作品の DIカラーグレーディングや DCP作成も承ります。",
  "index.screening_alt": "Alter Pictures 試写室",
  "index.about_lead": "Alter Pictures はプラットフォームにとらわれず、撮影現場とポスプロで培った経験をもとに、作品ごとに最適な方法を見つけます。",
  "index.contact_lead": "お見積りのご依頼をいただければ、内容を確認のうえご連絡いたします。",
  "index.contact_info_title": "連絡先",
  "index.address": "ソウル特別市永登浦区楊坪路149 <br>友林ライオンズバレー A棟1406号",
  "index.f_field": "ご依頼内容",
  "index.f_select": "選択してください",
  "index.f_opt_dit": "DIT(撮影データ管理)",
  "index.f_opt_sb": "Storyboard(絵コンテ・Webtoon)",
  "index.f_opt_prod": "Production(撮影制作)",
  "index.f_opt_cg": "CG(コンピュータグラフィックス)",
  "index.f_opt_vfx": "VFX(視覚効果)",
  "index.f_opt_di": "DI(カラーグレーディング)",
  "index.f_opt_promo": "企業PR映像",
  "index.f_desc": "プロジェクトの概要",
  "index.f_budget": "ご予算",
  "index.f_budget_1": "700万ウォン未満",
  "index.f_budget_2": "1,000万ウォン以上",
  "index.f_budget_3": "5,000万ウォン以上",
  "index.f_period": "ご希望のスケジュール",
  "index.f_period_hint": "納品希望日をお知らせください。",
  "index.f_name": "ご担当者名",
  "index.f_email": "ご担当者のメールアドレス",
  "index.f_phone": "ご担当者の電話番号",
  "index.f_privacy_title": "個人情報の収集・利用への同意",
  "index.f_privacy_text": "お問い合わせへの回答のため、ご担当者名・メールアドレス・電話番号をお預かりし、お問い合わせ対応の目的を達成した後は速やかに破棄します。詳しくは<a href=\"privacy/\">個人情報保護方針</a>をご覧ください。",
  "index.f_submit": "送信する",
  "index.f_done": "お問い合わせを受け付けました。追ってご連絡いたします。",
  "index.map_title": "アクセスマップ",
  "form.email_id_ph": "ユーザー名",
  "form.email_id_aria": "メールアドレスのユーザー名",
  "form.email_domain_ph": "直接入力",
  "form.email_domain_aria": "メールアドレスのドメイン",
  "form.email_select_aria": "メールアドレスのドメインを選択",
  "form.email_direct": "直接入力",
  "form.agree": "個人情報の収集・利用に同意します。",
  "form.msg_agree": "個人情報の収集・利用に同意してください。",
  "form.msg_email": "メールアドレスをご確認ください。",
  "form.msg_required": "必須項目をご確認ください。",
  "form.msg_mailto": "メールソフトが開いたら、送信ボタンを押してください。開かない場合は {email} 宛てに直接お送りください。",
  "form.msg_sending": "送信しています…",
  "form.msg_fail": "送信できませんでした。{email} 宛てに直接お送りください。",
  "sw.title": "Software · Alter Pictures",
  "sw.meta_desc": "AlterPictures Metadata Extractor ダウンロード · ライセンスのお申し込み",
  "sw.lead": "DITの現場で実際に使いながら磨いてきたツールです。無料でダウンロードいただけます。",
  "sw.icon_alt": "Metadata Extractor アプリアイコン",
  "sw.ver": "Version 2.8 · macOS 10.15 (Catalina) 以降",
  "sw.about": "撮影素材のクリップを読み込み、Metadata CSV と Clips Report · Thumbnails Report · Data Sheet の PDF を作成します。<br>サムネイルにはカメラ機種ごとの LUT を当てて出力できます。",
  "sw.beta": "2.x 版は無料ベータ版で、3.0 版から有料になります。不具合のご報告やご意見は <a href=\"mailto:alterpictures@naver.com\">alterpictures@naver.com</a> までお送りください。ありがとうございます。",
  "sw.req": "macOS 10.15 (Catalina) 以降 · Apple シリコン / Intel",
  "sw.trial": "インストール後5日間(120時間)、すべての機能を無料でお使いいただけます。継続してご利用の場合は、ライセンス申し込みフォームをお送りください。ベータ期間中はライセンスキーを無料でお送りします。",
  "sw.dl": "ダウンロード (DMG · 63MB)",
  "sw.prev_link": "過去のバージョン · 更新履歴",
  "sw.install_title": "インストール方法",
  "sw.install_1": "DMG を開き、<b>AlterPictures Metadata Extractor 설치</b>(インストーラ)をダブルクリックします。",
  "sw.install_2": "インストールが終わったら、「アプリケーション」フォルダから <b>Metadata Extractor</b> を起動します。",
  "sw.warn_title": "初めて開くときに「開発元を確認できない」という警告が表示された場合",
  "sw.warn_1": "<b>macOS 13 Ventura 以降</b>:<b>システム設定 &gt; プライバシーとセキュリティ</b>で、該当する項目の<b>「このまま開く」</b>をクリックします。",
  "sw.warn_2": "<b>macOS 10.15 Catalina ~ 12 Monterey</b>:インストーラを<b>右クリック(Control+クリック)→「開く」</b>を選び、再度表示されるダイアログで<b>「開く」</b>をクリックします。「開く」ボタンが表示されない場合は、<b>システム環境設定 &gt; セキュリティとプライバシー &gt; 一般</b>の下部にある<b>「このまま開く」</b>をクリックします。",
  "sw.warn_foot": "Apple のデベロッパ署名がないアプリのため表示される案内です。最初に一度開けば、次回からはそのまま起動できます。",
  "sw.form_title": "ライセンスのお申し込み",
  "sw.f_name": "お名前",
  "sw.f_company": "会社名 / ご所属",
  "sw.f_email": "メールアドレス",
  "sw.f_email_hint": "ライセンスキーをお送りするアドレスです。",
  "sw.f_phone": "電話番号",
  "sw.f_devices": "必要な台数",
  "sw.f_select": "選択してください",
  "sw.f_dev_1": "1台",
  "sw.f_dev_2": "2台",
  "sw.f_dev_3": "3台以上",
  "sw.f_memo": "備考",
  "sw.f_privacy_title": "個人情報の収集・利用への同意",
  "sw.f_privacy_text": "ライセンスの発行とご案内のため、お名前・メールアドレス・電話番号をお預かりし、ライセンス管理の目的を達成した後は速やかに破棄します。詳しくは<a href=\"../privacy/\">個人情報保護方針</a>をご覧ください。",
  "sw.refund_title": "申込みの撤回・返金について",
  "sw.refund_text": "<b>インストール後5日間の無料体験版をご用意しています。</b>デジタルコンテンツの性質上、<b>ライセンスキーをアプリに登録した後は申込みの撤回ができません</b>。登録前であれば、購入日から7日以内に撤回できます。<br><b>アプリが案内する主な機能のとおりに動作しない場合は</b>、購入日から30日以内に返金をご請求いただけます。詳しくは使用許諾契約の第6条・第9条をご確認ください。",
  "sw.f_submit": "ライセンスを申し込む",
  "sw.f_done": "ライセンスのお申し込みを受け付けました。確認後、ご入力のメールアドレスにライセンスキーをお送りします。",
  "sw.rel_lead": "2.4 版の初公開以来、現場の声を取り入れながら改良を続けています。過去のバージョンもすべてダウンロードいただけます。",
  "sw.rel_latest": "Latest",
  "sw.rel_first": "First Release",
  "sw.rel_dl": "DMG ダウンロード",
  "sw.rel_req_1015": "macOS 10.15 以降 · 63MB",
  "sw.rel_req_11": "macOS 11 以降 · 63MB",
  "sw.r28_1": "出力物ごとにファイルのまとめ方を選択:全ロールで1ファイル · カメラごとに1ファイル · ロールごとに1ファイル",
  "sw.r28_2": "追加されたロールだけを読み込み、既存の結果に追記",
  "sw.r28_3": "出力プレビュー:仕上がりの1ページをその場で確認(LUT 適用前・後を比較)",
  "sw.r27_1": "Data Sheet の項目を Clips · Thumbnails Report と統一",
  "sw.r27_2": "ライセンス画面:Enter キーで登録 · 同じメールアドレスで2つ目の製品版キーの登録に対応",
  "sw.r27_3": "登録デバイス名を「MacBook Pro 16インチ (2021)」のように表示",
  "sw.r27_4": "使用許諾契約を改訂",
  "sw.r26_1": "macOS 10.15 Catalina からのインストール · 起動に対応",
  "sw.r26_2": "インストーラの案内を改善",
  "sw.r25_1": "まとめ版の Clips · Thumbnails Report で、ロールが変わると新しいページから開始",
  "sw.r25_2": "カメラ表記を統一(例:ARRI ALEXA 35)",
  "sw.r25_3": "ライセンス登録後に読み込み中のまま止まる問題を修正",
  "sw.r24_1": "ホームページでの初公開バージョン",
  "sw.r24_2": "Metadata CSV · Clips Report · Thumbnails Report · Data Sheet PDF を出力",
  "sw.r24_3": "カメラ機種ごとの LUT を適用したサムネイル作成",
  "sw.r24_4": "5日間の無料体験 · ライセンス登録",
  "sw.rel_foot": "過去のバージョンは、最新版に問題がある場合のみお使いください。製品版キーは過去のバージョンでもご利用いただけます。",
  "privacy.title": "個人情報保護方針 · Alter Pictures",
  "privacy.meta_desc": "AlterPictures 個人情報保護方針(ホームページ · Metadata Extractor ライセンスサーバー) / Privacy Policy",
  "privacy.lead": "個人情報保護方針 · Privacy Policy"
 },
 "zh": {
  "common.nav_home_aria": "Alter Pictures 首页",
  "common.nav_menu_open": "打开菜单",
  "common.lang_button": "语言",
  "common.footer_privacy": "隐私政策",
  "common.to_top": "返回顶部",
  "common.prev": "上一张",
  "common.next": "下一张",
  "common.dot_n": "查看第{n}张",
  "common.close": "关闭",
  "index.meta_desc": "Alter Pictures - DIT、剪辑、分镜·条漫、制片、DI调色、CG/视效（VFX）、企业宣传片、放映厅租赁",
  "index.og_desc": "Alter Pictures 是一家影视制作与后期工作室，提供从拍摄现场数据管理到剪辑、DI调色、CG/视效（VFX）及 DCP 制作的全流程服务。",
  "index.hero_aria": "主视觉图片",
  "index.sw_aria": "软件介绍",
  "index.sw_label": "SOFTWARE · 免费测试版",
  "index.sw_desc": "读取原始拍摄素材片段，生成供剪辑室和后期交付使用的报表的 macOS 应用",
  "index.sw_btn": "了解详情",
  "index.portfolio_sub": "业务领域",
  "index.dit_lead": "专业数据管理员凭借丰富的现场经验，安全地备份和管理拍摄数据。<br>同时负责管理时间码发生器，将同期录音与画面进行声画同步并转码为剪辑用素材，让后期制作更加顺畅。",
  "index.dit_aria": "DIT 作品",
  "index.dit_alt": "DIT 参与作品",
  "index.edit_title": "剪辑 EDIT",
  "index.edit_lead": "凭借多年经验，通过剪辑为拍摄素材注入作品应有的呼吸与节奏。",
  "index.edit_aria": "剪辑作品",
  "index.edit_alt": "剪辑参与作品",
  "index.sb_lead": "为电影、电视剧等各类影像作品绘制分镜（故事板）。<br>同时承接以动画为基础的条漫（Webtoon）创作。",
  "index.sb_aria": "分镜作品",
  "index.sb_alt": "分镜参与作品",
  "index.prod_lead": "追求最好的拍摄现场。<br>为剧组人员营造专注拍摄的环境，<br>以现场制片提升作品的完成度。",
  "index.prod_aria": "制片作品",
  "index.prod_alt": "制片参与作品",
  "index.di_iframe_title": "DI 调色视频",
  "index.vfx_lead": "由视效总监亲自负责从前期制作到后期制作的全过程，打造高完成度的成片；<br>视效制片稳定把控进度，确保按期交付。",
  "index.vfx_aria": "CG / 视效作品",
  "index.vfx_alt": "CG / 视效参与作品",
  "index.promo_title": "企业宣传片",
  "index.promo_lead": "企业宣传片从策划到制作全程由我们亲自负责。",
  "index.cap_1": "2022 仁川元宇宙",
  "index.cap_2": "2022 OMG 工作坊",
  "index.cap_5": "[Hanson Porto 沙发] 开始懂得属于自己的休息",
  "index.cap_6": "[Hanson Porto 沙发] 无法放弃的舒适",
  "index.cap_7": "[CJ Freshway] 努力过好每一天的上班族，需要 Agent Fresh",
  "index.cap_8": "[CJ Freshway] 分身乏术的老板，需要 Agent Fresh",
  "index.screening_title": "放映厅租赁",
  "index.screening_lead": "提供配备 BARCO 影院放映机的 Alter Pictures 放映厅租赁服务，<br>并承接电影及各类影像作品的 DI 调色与 DCP 制作。",
  "index.screening_alt": "Alter Pictures 放映厅",
  "index.about_lead": "Alter Pictures 不受平台限制，凭借在拍摄现场与后期制作中积累的经验，为每部作品找到最合适的解决方案。",
  "index.contact_lead": "请留下询价信息，我们确认后会尽快与您联系。",
  "index.contact_info_title": "联系方式",
  "index.address": "首尔特别市永登浦区杨坪路149 <br>友林狮子谷 A栋1406号",
  "index.f_field": "委托类别",
  "index.f_select": "请选择",
  "index.f_opt_dit": "DIT（拍摄数据管理）",
  "index.f_opt_sb": "Storyboard（分镜·条漫）",
  "index.f_opt_prod": "Production（现场制片）",
  "index.f_opt_cg": "CG（计算机图形）",
  "index.f_opt_vfx": "VFX（视觉特效）",
  "index.f_opt_di": "DI（调色）",
  "index.f_opt_promo": "企业宣传片",
  "index.f_desc": "项目说明",
  "index.f_budget": "预算",
  "index.f_budget_1": "不足700万韩元",
  "index.f_budget_2": "1,000万韩元以上",
  "index.f_budget_3": "5,000万韩元以上",
  "index.f_period": "期望日程",
  "index.f_period_hint": "请填写期望的交付日期。",
  "index.f_name": "联系人姓名",
  "index.f_email": "联系人邮箱",
  "index.f_phone": "联系人电话",
  "index.f_privacy_title": "个人信息收集及使用同意",
  "index.f_privacy_text": "为答复咨询，我们将收集联系人姓名、邮箱和电话号码，咨询处理完毕后立即销毁。详情请参阅<a href=\"privacy/\">隐私政策</a>。",
  "index.f_submit": "提交咨询",
  "index.f_done": "您的咨询已提交，我们会尽快与您联系。",
  "index.map_title": "交通位置地图",
  "form.email_id_ph": "用户名",
  "form.email_id_aria": "邮箱用户名",
  "form.email_domain_ph": "手动输入",
  "form.email_domain_aria": "邮箱域名",
  "form.email_select_aria": "选择邮箱域名",
  "form.email_direct": "手动输入",
  "form.agree": "我同意收集及使用个人信息。",
  "form.msg_agree": "请同意收集及使用个人信息。",
  "form.msg_email": "请检查邮箱地址。",
  "form.msg_required": "请检查必填项。",
  "form.msg_mailto": "邮件程序打开后，请点击发送。如未打开，请直接发送邮件至 {email}。",
  "form.msg_sending": "正在发送…",
  "form.msg_fail": "发送失败，请直接发送邮件至 {email}。",
  "sw.title": "软件 · Alter Pictures",
  "sw.meta_desc": "AlterPictures Metadata Extractor 下载 · 申请许可证",
  "sw.lead": "这是我们在 DIT 现场亲自使用、不断打磨的工具，可免费下载。",
  "sw.icon_alt": "Metadata Extractor 应用图标",
  "sw.ver": "Version 2.8 · macOS 10.15 (Catalina) 或更高版本",
  "sw.about": "读取原始拍摄素材片段，生成 Metadata CSV 以及 Clips Report · Thumbnails Report · Data Sheet PDF。<br>截取缩略图时可按摄影机型号套用 LUT 后输出。",
  "sw.beta": "2.x 版本为免费测试版，自 3.0 版本起转为付费。如有问题或建议，请发送至 <a href=\"mailto:alterpictures@naver.com\">alterpictures@naver.com</a>。谢谢。",
  "sw.req": "macOS 10.15 (Catalina) 或更高版本 · Apple Silicon / Intel",
  "sw.trial": "安装后 5 天（120 小时）内可免费使用全部功能。如需继续使用，请提交许可证申请表。测试期间许可证密钥免费发放。",
  "sw.dl": "下载（DMG · 63MB）",
  "sw.prev_link": "下载旧版本 · 查看版本记录",
  "sw.install_title": "安装方法",
  "sw.install_1": "打开 DMG，双击 <b>AlterPictures Metadata Extractor 설치</b>（安装程序）。",
  "sw.install_2": "安装完成后，在“应用程序”文件夹中运行 <b>Metadata Extractor</b>。",
  "sw.warn_title": "首次打开时如出现“无法验证开发者”的警告",
  "sw.warn_1": "<b>macOS 13 Ventura 或更高版本</b>：在<b>系统设置 &gt; 隐私与安全性</b>中，点按该项目旁的<b>“仍要打开”</b>。",
  "sw.warn_2": "<b>macOS 10.15 Catalina ~ 12 Monterey</b>：在安装文件上<b>右键点按（Control-点按）→ 打开</b>，然后在再次弹出的窗口中点按<b>打开</b>。如看不到“打开”按钮，请前往<b>系统偏好设置 &gt; 安全性与隐私 &gt; 通用</b>，点按下方的<b>“仍要打开”</b>。",
  "sw.warn_foot": "此提示是因为应用未经 Apple 开发者签名而出现。只需首次手动打开一次，之后即可直接运行。",
  "sw.form_title": "申请许可证",
  "sw.f_name": "姓名",
  "sw.f_company": "公司 / 所属单位",
  "sw.f_email": "邮箱",
  "sw.f_email_hint": "用于接收许可证密钥的地址。",
  "sw.f_phone": "联系电话",
  "sw.f_devices": "所需设备数量",
  "sw.f_select": "请选择",
  "sw.f_dev_1": "1台",
  "sw.f_dev_2": "2台",
  "sw.f_dev_3": "3台及以上",
  "sw.f_memo": "备注",
  "sw.f_privacy_title": "个人信息收集及使用同意",
  "sw.f_privacy_text": "为发放许可证及提供相关通知，我们将收集姓名、邮箱和联系电话，许可证管理目的结束后立即销毁。详情请参阅<a href=\"../privacy/\">隐私政策</a>。",
  "sw.refund_title": "撤回购买·退款说明",
  "sw.refund_text": "<b>提供安装后 5 天免费试用。</b>由于数字内容的特殊性，<b>许可证密钥在应用中注册后，将无法撤回购买</b>；注册前，可在购买之日起 7 天内撤回。<br><b>如应用无法按所说明的主要功能正常运行</b>，可在购买之日起 30 天内申请退款。详情以使用许可协议第6条、第9条为准。",
  "sw.f_submit": "申请许可证",
  "sw.f_done": "许可证申请已提交。确认后，我们会将许可证密钥发送至您填写的邮箱。",
  "sw.rel_lead": "自 2.4 版本首次公开以来，我们持续根据现场反馈进行改进。所有旧版本均可下载。",
  "sw.rel_latest": "最新版",
  "sw.rel_first": "首个公开版本",
  "sw.rel_dl": "下载 DMG",
  "sw.rel_req_1015": "macOS 10.15 或更高版本 · 63MB",
  "sw.rel_req_11": "macOS 11 或更高版本 · 63MB",
  "sw.r28_1": "可为每种输出选择文件合并方式：全部卷合为一个文件 · 每个机位一个文件 · 每卷一个文件",
  "sw.r28_2": "仅读取新增的卷，并追加到已有结果中",
  "sw.r28_3": "输出预览：直接查看成品的一页（可对比套用 LUT 前后效果）",
  "sw.r27_1": "Data Sheet 的项目与 Clips · Thumbnails Report 统一",
  "sw.r27_2": "许可证窗口：可按 Enter 键注册 · 支持用同一邮箱注册第二个正式密钥",
  "sw.r27_3": "已注册设备名称显示为“MacBook Pro 16 英寸 (2021)”等形式",
  "sw.r27_4": "完善使用许可协议",
  "sw.r26_1": "支持在 macOS 10.15 Catalina 及以上版本安装和运行",
  "sw.r26_2": "完善安装程序说明",
  "sw.r25_1": "合并版 Clips · Thumbnails Report 中，换卷时从新的一页开始",
  "sw.r25_2": "统一摄影机名称写法（例：ARRI ALEXA 35）",
  "sw.r25_3": "修复注册许可证后画面持续加载的问题",
  "sw.r24_1": "官网首次公开版本",
  "sw.r24_2": "输出 Metadata CSV · Clips Report · Thumbnails Report · Data Sheet PDF",
  "sw.r24_3": "按摄影机型号套用 LUT 的缩略图截取",
  "sw.r24_4": "5 天免费试用 · 许可证注册",
  "sw.rel_foot": "请仅在最新版本出现问题时使用旧版本。正式密钥在旧版本中同样可用。",
  "privacy.title": "隐私政策 · Alter Pictures",
  "privacy.meta_desc": "AlterPictures 隐私政策（官网 · Metadata Extractor 许可证服务器）/ Privacy Policy",
  "privacy.lead": "隐私政策 · Privacy Policy"
 }
};

  /* ───── 언어 전환 엔진 ─────
     한국어는 HTML에 적힌 글자가 원본입니다. 다른 언어는 위 사전(DICT)에서 가져옵니다.
     data-i18n="키"            → 요소 안의 글자(HTML) 교체
     data-i18n-attr="속성:키;…" → alt·aria-label·placeholder·content 같은 속성 교체
     data-lang-block="ja"      → 그 언어일 때만 보이는 덩어리(개인정보 처리방침 본문) */
  var LANGS = ["ko", "en", "ja", "zh"];
  var HTML_LANG = { ko: "ko", en: "en", ja: "ja", zh: "zh-Hans" };
  var MAP_HL = { ko: "ko", en: "en", ja: "ja", zh: "zh-CN" };
  var KEY = "ap-lang";
  var orig = {}; // 한국어 원본 보관
  var current = "ko";

  function store(v) { try { if (v) localStorage.setItem(KEY, v); return localStorage.getItem(KEY); } catch (e) { return null; } }
  function pick() {
    var q = (location.search.match(/[?&]lang=(ko|en|ja|zh)\b/) || [])[1];
    if (q) { store(q); return q; }
    var s = store();
    return LANGS.indexOf(s) >= 0 ? s : "ko";
  }
  function t(key, vars) {
    var d = DICT[current] || {};
    var v = d[key] != null ? d[key] : (orig[key] != null ? orig[key] : (DICT.ko && DICT.ko[key]) || "");
    if (vars) Object.keys(vars).forEach(function (k) { v = v.split("{" + k + "}").join(vars[k]); });
    return v;
  }

  function apply(lang) {
    current = LANGS.indexOf(lang) >= 0 ? lang : "ko";
    document.documentElement.lang = HTML_LANG[current];
    document.documentElement.setAttribute("data-lang", current);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(k in orig)) orig[k] = el.tagName === "TITLE" ? el.textContent : el.innerHTML;
      var v = t(k);
      if (el.tagName === "TITLE") el.textContent = v; else el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"), attr = p[0].trim(), k = (p[1] || "").trim();
        if (!attr || !k) return;
        var ok = k + "@" + attr;
        if (!(ok in orig)) orig[ok] = el.getAttribute(attr) || "";
        var d = DICT[current] || {};
        el.setAttribute(attr, current === "ko" ? orig[ok] : (d[k] != null ? d[k] : orig[ok]));
      });
    });
    document.querySelectorAll("[data-lang-block]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang-block") !== current;
    });
    document.querySelectorAll("iframe[data-map]").forEach(function (f) {
      var src = f.getAttribute("src").replace(/([?&])hl=[^&]*/, "$1hl=" + MAP_HL[current]);
      if (src.indexOf("hl=") < 0) src += "&hl=" + MAP_HL[current];
      if (src !== f.getAttribute("src")) f.setAttribute("src", src);
    });
    document.querySelectorAll(".dots").forEach(function (box) {
      [].forEach.call(box.children, function (li, n) { li.setAttribute("aria-label", t("common.dot_n", { n: n + 1 })); });
    });
    document.querySelectorAll(".lang-list button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === current;
      b.classList.toggle("is-current", on);
      b.setAttribute("aria-current", on ? "true" : "false");
    });
    document.documentElement.classList.remove("i18n-wait");
  }

  function setLang(lang) { store(lang); apply(lang); }

  /* 메뉴의 언어 버튼 */
  function setupSwitcher() {
    document.querySelectorAll(".lang").forEach(function (box) {
      var btn = box.querySelector(".lang-btn");
      function close() { box.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = box.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      box.querySelectorAll(".lang-list button").forEach(function (b) {
        b.addEventListener("click", function (e) {
          e.stopPropagation();
          setLang(b.getAttribute("data-lang"));
          close();
          var menu = document.getElementById("menu"), toggle = document.querySelector(".nav-toggle");
          if (menu) menu.classList.remove("is-open");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("click", function (e) { if (!box.contains(e.target)) close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    });
  }

  window.APi18n = { t: t, set: setLang, get: function () { return current; } };
  apply(pick());
  setupSwitcher();
})();
