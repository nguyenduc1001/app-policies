// Renewly-Đ — nội dung hướng dẫn. Ảnh: store-shots/guide-raw/renewly/<lang>/<img>.png (bản demo, dữ liệu mẫu)
module.exports = {
  name: 'Renewly-Đ',
  icon: 'D:/Codes/app-policies/apps/img/renewly.png',
  accent: '#be185d',
  accentDark: '#f472b6',
  soft: '#fce7f3',
  terms: true,
  // Android screenshots: cut the status bar (95 px of 2280)
  cropTopRatio: 95 / 2280,
  text: {
    en: {
      intro:
        'Renewly-Đ reminds you before your visa, residence card, passport, driver’s license, insurance and other documents expire, for the whole family, with a checklist for each renewal in Japan. No account is needed: your documents and photos stay on your phone.',
      sections: [
        {
          id: 'home', title: 'Home', img: 'home',
          body: ['**Home** shows what needs attention: expired items, items due within 30 days and everything you track, plus this week, bin days, the exchange rate, weather and today’s to-do list.'],
          tips: ['Tap a tile to open the matching list.'],
        },
        {
          id: 'companion', title: 'Your companion', img: 'companion',
          body: ['A companion walks with you on every screen. It tells you the most useful thing right now: a deadline coming close, a bill due tomorrow, a trip with a document that expires too soon, or a tip for the page you are on.'],
          steps: ['Tap the character to hear it, and the arrows in the bubble for the next or previous message. The number shows how many messages are waiting.', 'Drag it to the left or right edge, or let it stand on the bar at the bottom.', 'Choose between Mika, Fumi, Ren and Hana, or turn it off, in **Settings → Companion**.'],
          tips: ['The same character also appears in your phone’s notifications.'],
        },
        {
          id: 'upcoming', title: 'Coming up', img: 'list',
          body: ['Scroll down on Home to see everything due in the next 90 days, soonest first. Each row shows whose item it is and how many days are left.'],
          steps: ['Use **Everyone** at the top right to show one family member only.', 'Tap a row to open the item.'],
        },
        {
          id: 'add', title: 'Adding an item', img: 'add',
          body: ['Tap the green **+** in the middle of the bottom bar and choose what to track: residence card, visa, passport, My Number card, driver’s license, insurance, car inspection (shaken), lease, health check-up, pets and more.'],
          steps: ['**Scan a card to fill in**: photograph a residence card, passport or license, and also a car inspection certificate, insurance policy, lease, tax bill, signature certificate or payment card. The type and expiry date are read on your phone; nothing is uploaded. Compare the date with the photo before you save.', '**Add yearly deadlines in one tap**: add recurring dates such as tax and insurance payments at once.', 'Or pick a type and enter the expiry date yourself.'],
        },
        {
          id: 'detail', title: 'Renewal progress and checklist', img: 'detail',
          body: ['Open an item to see the days left, who it belongs to, how often it repeats and when you will be reminded.'],
          steps: ['Set the progress: **Not started**, **Preparing** or **Submitted**.', 'Tick the steps of the **Renewal checklist** as you go: when you can apply, which forms and photos you need, where to go.'],
          tips: ['The checklist follows the procedures in Japan. Always confirm the latest rules with the office in charge.'],
        },
        {
          id: 'items', title: 'All items', img: 'all',
          body: ['The **Items** tab lists every document by category. Search by name, filter by category, or show one family member with **Everyone**.'],
        },
        {
          id: 'plan', title: 'Plan', img: 'plan',
          body: ['The **Plan** tab shows the next 12 months for the whole family. **Start now** lists items that are overdue, or due within 30 days and not started yet.'],
        },
        {
          id: 'notifications', title: 'Reminders, notifications and app lock', img: 'notify',
          body: ['Each item reminds you several times before it expires (for example 90, 30 and 7 days before). Change this in the item.'],
          steps: ['In **Settings → Notifications**, turn on notifications and choose the reminder time.', '**Morning summary every day** and **Weekly summary on Monday mornings** give a short overview.', '**Add to my calendar** puts expiry dates into your phone’s calendar.', '**Security → App lock**: ask for your fingerprint, face or screen lock when Renewly-Đ opens, to keep passport and residence card photos private.'],
        },
        {
          id: 'widget', title: 'Home screen widgets', img: 'widget', wide: true, badge: 'NEW',
          body: ['Your next deadline on the home screen, without opening the app. The companion says what matters now, and the widget also shows the weather, the next bin day and a bill that is due soon.'],
          steps: ['**iPhone**: touch and hold an empty part of the Home Screen, tap **Edit** (or **+**), search for Renewly-Đ and choose small, medium or large.', '**Android**: touch and hold the home screen, tap **Widgets**, find Renewly-Đ and choose the small (2×2) or wide (4×2) one. Make it taller to list more items.', 'Tap the widget to open what it is about.'],
          tips: ['The widget looks ahead by itself for about a week. Open the app now and then to keep it fresh.', 'Anyone who can see your screen can read the widget, also when App lock is on. Remove it if you prefer to keep your documents private.'],
        },
        {
          id: 'family', title: 'Family members', img: 'family',
          body: ['Keep documents for your partner, children and parents in the same app. Every item can belong to one person.'],
          steps: ['Open **Settings → Family members**.', 'Tap **Add member**, enter a name and choose the relationship.'],
        },
        {
          id: 'backup', title: 'Backup and sync', img: 'backup',
          body: ['Your data is only on your phone, so make a backup before you change phones.'],
          steps: ['**Export backup file**: saves all items, family members and photos in one file. Keep it in Google Drive or on a computer and open it on the new phone with **Restore from file**.', '**Sync with Google Drive** (and iCloud on iPhone): enter a sync password and sign in. Your phones and tablets then share the same list, encrypted with that password.'],
          tips: ['Use the same sync password on every device. If you forget it, the data on Drive cannot be recovered.', 'To remove your synced copies, use **Delete data on Google Drive** (or **iCloud**) in Settings. The records on this device stay.'],
        },
        {
          id: 'settings', title: 'Country, language and appearance', img: 'settings',
          body: ['In **Settings** choose the country you live in (for holidays and procedures), the app language, light or dark mode, the app color and what Home shows.', '**Style** turns the whole app into a manga page, and **Bottom bar** lets the bar float or sit along the bottom edge. The header shows short facts that matter now, such as the weather, a bill that is due or the exchange rate; tap one to open it, or turn them off with **Facts on the header**.', 'The app is free thanks to ads. In **Settings → Ads** you can remove them with a monthly subscription.'],
        },
      ],
    },
    vi: {
      intro:
        'Renewly-Đ nhắc bạn trước khi visa, thẻ cư trú, hộ chiếu, bằng lái, bảo hiểm và các giấy tờ khác hết hạn, cho cả gia đình, kèm checklist thủ tục gia hạn ở Nhật. Không cần tài khoản: giấy tờ và hình ảnh nằm trên điện thoại của bạn.',
      sections: [
        {
          id: 'home', title: 'Trang chủ', img: 'home',
          body: ['**Trang chủ** cho thấy việc cần chú ý: giấy tờ đã hết hạn, sắp hết hạn trong 30 ngày, số mục đang theo dõi, cùng tuần này, lịch đổ rác, tỷ giá, thời tiết và việc hôm nay.'],
          tips: ['Chạm vào một ô để mở danh sách tương ứng.'],
        },
        {
          id: 'companion', title: 'Bạn đồng hành', img: 'companion',
          body: ['Nhân vật đồng hành đi cùng bạn ở mọi trang và nói điều hữu ích nhất lúc đó: giấy tờ sắp hết hạn, khoản phải trả ngày mai, chuyến đi có giấy tờ hết hạn quá sớm, hoặc mẹo cho trang đang mở.'],
          steps: ['Chạm vào nhân vật để nghe, bấm mũi tên trong bong bóng để xem câu tiếp hoặc câu trước. Con số cho biết còn bao nhiêu lời nhắn.', 'Kéo nhân vật sang mép trái, mép phải, hoặc cho đứng trên thanh ở đáy màn hình.', 'Chọn Mika, Fumi, Ren hay Hana, hoặc tắt đi, trong **Cài đặt → Bạn đồng hành**.'],
          tips: ['Nhân vật này cũng xuất hiện trong thông báo của điện thoại.'],
        },
        {
          id: 'upcoming', title: 'Sắp đến hạn', img: 'list',
          body: ['Kéo xuống ở Trang chủ để xem mọi mục đến hạn trong 90 ngày tới, gần nhất ở trên. Mỗi dòng cho biết của ai và còn bao nhiêu ngày.'],
          steps: ['Dùng **Cả nhà** ở góc phải để chỉ xem của một người.', 'Chạm vào một dòng để mở chi tiết.'],
        },
        {
          id: 'add', title: 'Thêm giấy tờ', img: 'add',
          body: ['Bấm nút **+** màu xanh ở giữa thanh dưới rồi chọn loại cần theo dõi: thẻ cư trú, visa, hộ chiếu, thẻ My Number, bằng lái, bảo hiểm, đăng kiểm xe (shaken), hợp đồng thuê nhà, khám sức khỏe, thú cưng…'],
          steps: ['**Chụp thẻ để tự điền**: chụp thẻ cư trú, hộ chiếu, bằng lái, và cả giấy đăng kiểm xe, hợp đồng bảo hiểm, hợp đồng thuê nhà, giấy báo thuế, chứng thư chữ ký số hay thẻ thanh toán. Loại giấy tờ và ngày hết hạn được đọc ngay trên máy, không tải ảnh lên đâu cả. Hãy so ngày với ảnh trước khi lưu.', '**Thêm nhanh các hạn hằng năm**: thêm một lần các hạn lặp lại như đóng thuế, bảo hiểm.', 'Hoặc chọn loại giấy tờ và tự nhập ngày hết hạn.'],
        },
        {
          id: 'detail', title: 'Tiến độ và checklist thủ tục', img: 'detail',
          body: ['Mở một mục để xem số ngày còn lại, của ai, lặp lại bao lâu một lần và khi nào được nhắc.'],
          steps: ['Chọn tiến độ: **Chưa làm**, **Đang chuẩn bị** hoặc **Đã nộp hồ sơ**.', 'Đánh dấu từng bước trong **Checklist thủ tục**: khi nào được nộp, cần giấy tờ và ảnh gì, nộp ở đâu.'],
          tips: ['Checklist theo thủ tục ở Nhật. Hãy luôn xác nhận quy định mới nhất với cơ quan phụ trách.'],
        },
        {
          id: 'items', title: 'Tất cả giấy tờ', img: 'all',
          body: ['Tab **Tất cả** liệt kê mọi giấy tờ theo nhóm. Tìm theo tên, lọc theo nhóm, hoặc chỉ xem của một người bằng **Cả nhà**.'],
        },
        {
          id: 'plan', title: 'Lịch 12 tháng', img: 'plan',
          body: ['Tab **Lịch** cho thấy 12 tháng tới của cả gia đình. Mục **Bắt đầu ngay** gom những giấy tờ đã quá hạn, hoặc còn dưới 30 ngày mà chưa bắt đầu làm.'],
        },
        {
          id: 'notifications', title: 'Nhắc hạn, thông báo và khóa ứng dụng', img: 'notify',
          body: ['Mỗi mục nhắc nhiều lần trước khi hết hạn (ví dụ trước 90, 30 và 7 ngày). Có thể đổi trong từng mục.'],
          steps: ['Trong **Cài đặt → Thông báo**, bật thông báo và chọn giờ nhắc.', '**Tóm tắt buổi sáng mỗi ngày** và **Tóm tắt tuần vào sáng thứ Hai** cho bạn cái nhìn nhanh.', '**Đồng bộ vào lịch** thêm ngày hết hạn vào lịch của điện thoại.', '**Bảo mật → Khóa ứng dụng**: yêu cầu vân tay, khuôn mặt hoặc mã khóa màn hình khi mở Renewly-Đ, để giữ riêng tư ảnh hộ chiếu và thẻ cư trú.'],
        },
        {
          id: 'widget', title: 'Widget ở màn hình chính', img: 'widget', wide: true, badge: 'MỚI',
          body: ['Xem hạn gần nhất ngay trên màn hình chính, không cần mở app. Nhân vật đồng hành nói điều quan trọng lúc đó; widget còn hiện thời tiết, lịch đổ rác và hóa đơn sắp đến hạn.'],
          steps: ['**iPhone**: nhấn giữ chỗ trống trên màn hình chính, bấm **Sửa** (hoặc **+**), tìm Renewly-Đ rồi chọn cỡ nhỏ, vừa hoặc lớn.', '**Android**: nhấn giữ màn hình chính, bấm **Tiện ích**, tìm Renewly-Đ rồi chọn cỡ nhỏ (2×2) hoặc ngang (4×2). Kéo cao thêm để hiện nhiều mục hơn.', 'Chạm vào widget để mở đúng phần đang được nhắc.'],
          tips: ['Widget tự tính trước cho khoảng một tuần. Thỉnh thoảng hãy mở app để cập nhật.', 'Ai nhìn thấy màn hình cũng đọc được widget, kể cả khi đã bật Khóa ứng dụng. Nếu muốn giữ kín, hãy gỡ widget.'],
        },
        {
          id: 'family', title: 'Thành viên gia đình', img: 'family',
          body: ['Lưu giấy tờ của vợ/chồng, con, bố mẹ trong cùng một app. Mỗi mục thuộc về một người.'],
          steps: ['Mở **Cài đặt → Thành viên gia đình**.', 'Bấm **Thêm thành viên**, nhập tên và chọn quan hệ.'],
        },
        {
          id: 'backup', title: 'Sao lưu và đồng bộ', img: 'backup',
          body: ['Dữ liệu chỉ nằm trên điện thoại, nên hãy sao lưu trước khi đổi máy.'],
          steps: ['**Xuất file sao lưu**: lưu mọi giấy tờ, thành viên và hình ảnh vào một file. Cất file vào Google Drive hoặc máy tính, rồi mở trên máy mới bằng **Khôi phục từ file**.', '**Đồng bộ Google Drive** (và iCloud trên iPhone): nhập mật khẩu đồng bộ rồi đăng nhập. Các điện thoại, máy tính bảng sẽ dùng chung một danh sách, được mã hóa bằng mật khẩu đó.'],
          tips: ['Dùng cùng một mật khẩu đồng bộ trên mọi máy. Nếu quên mật khẩu thì không khôi phục được dữ liệu trên Drive.', 'Muốn xoá bản đã đồng bộ, dùng **Xoá dữ liệu trên Google Drive** (hoặc **iCloud**) trong Cài đặt. Giấy tờ trên máy này vẫn còn.'],
        },
        {
          id: 'settings', title: 'Quốc gia, ngôn ngữ và giao diện', img: 'settings',
          body: ['Trong **Cài đặt**, chọn quốc gia đang sống (để có ngày lễ và thủ tục phù hợp), ngôn ngữ, giao diện sáng/tối, màu app và những gì hiện ở Trang chủ.', '**Kiểu giao diện** biến cả app thành trang truyện manga, **Thanh dock** chọn dock nổi hoặc liền đáy. Đầu trang hiện thông tin đang cần như thời tiết, hoá đơn tới hạn, tỷ giá: chạm để mở, hoặc tắt ở **Thông tin trên header**.', 'App miễn phí nhờ quảng cáo. Trong **Cài đặt → Quảng cáo** có thể bỏ quảng cáo bằng gói đăng ký hằng tháng.'],
        },
      ],
    },
    ja: {
      intro:
        'Renewly-Đ は、ビザ・在留カード・パスポート・運転免許証・保険などの期限が来る前に、家族の分までまとめてお知らせするアプリです。日本での更新手続きのチェックリスト付き。アカウントは不要で、書類と写真はスマホの中だけに保存されます。',
      sections: [
        {
          id: 'home', title: 'ホーム', img: 'home',
          body: ['「**ホーム**」には、期限切れ・30 日以内に期限が来るもの・管理中の件数と、今週の予定、ごみの日、為替レート、天気、今日のやることが表示されます。'],
          tips: ['タイルを押すと、その一覧が開きます。'],
        },
        {
          id: 'companion', title: 'パートナー', img: 'companion',
          body: ['パートナーがどの画面でもいっしょにいて、いま一番役に立つことを教えてくれます。近づいた期限、明日の支払い、期限が早すぎる書類のある旅行、開いている画面のヒントなどです。'],
          steps: ['キャラをタップすると話します。吹き出しの矢印で前後のひとことへ。数字は残っているお知らせの数です。', 'ドラッグで左右の端や、画面下のバーの上に移動できます。', '**設定 → パートナー** で、Mika・Fumi・Ren・Hana から選べます。オフにもできます。'],
          tips: ['スマホの通知にも同じキャラが登場します。'],
        },
        {
          id: 'upcoming', title: 'もうすぐ期限', img: 'list',
          body: ['ホームを下にスクロールすると、90 日以内に期限が来るものが近い順に並びます。誰の書類か、あと何日かが一目でわかります。'],
          steps: ['右上の「**家族全員**」で、ひとりだけの表示に切り替えられます。', '行を押すと詳細が開きます。'],
        },
        {
          id: 'add', title: '書類を登録する', img: 'add',
          body: ['下のバーの真ん中にある緑の「**＋**」を押し、管理したいものを選びます。在留カード、ビザ、パスポート、マイナンバーカード、運転免許証、保険、車検、賃貸契約、健康診断、ペットなど。'],
          steps: ['「**カードを撮影して自動入力**」: 在留カード・パスポート・免許証のほか、車検証、保険証券、賃貸契約書、税金の納付書、電子証明書、支払い用カードを撮影すると、種類と有効期限を端末内で読み取ります。画像はアップロードされません。保存の前に、期限を写真と見比べてください。', '「**毎年の期限をまとめて追加**」: 税金や保険の支払いなど、毎年の期限を一度に追加します。', '種類を選んで、期限を手で入力することもできます。'],
        },
        {
          id: 'detail', title: '更新の進み具合とチェックリスト', img: 'detail',
          body: ['書類を開くと、残りの日数、対象者、繰り返し、通知のタイミングが確認できます。'],
          steps: ['進み具合を「**未着手**」「**準備中**」「**申請済み**」から選びます。', '「**手続きチェックリスト**」の項目 (申請できる時期、必要な書類と写真、窓口など) を、済んだものからチェックします。'],
          tips: ['チェックリストは日本の手続きにもとづく目安です。最新の内容は必ず担当の窓口でご確認ください。'],
        },
        {
          id: 'items', title: 'すべての書類', img: 'all',
          body: ['「**一覧**」タブでは、すべての書類を分類ごとに表示します。名前で検索したり、分類や「**家族全員**」で絞り込んだりできます。'],
        },
        {
          id: 'plan', title: '12 か月の予定', img: 'plan',
          body: ['「**予定**」タブでは、家族のこれから 12 か月をひと目で確認できます。「**今すぐ始める**」には、期限切れ、または 30 日以内でまだ手を付けていないものが並びます。'],
        },
        {
          id: 'notifications', title: '期限のお知らせ・アプリのロック', img: 'notify',
          body: ['書類ごとに、期限の前に何回かお知らせします (例: 90 日前・30 日前・7 日前)。書類の画面で変更できます。'],
          steps: ['「**設定 → 通知**」で通知をオンにし、通知時刻を選びます。', '「**毎朝のまとめ**」と「**月曜朝に今週のまとめ**」で、予定を短く確認できます。', '「**カレンダーに追加**」をオンにすると、期限をスマホのカレンダーに入れます。', '「**セキュリティ → アプリのロック**」をオンにすると、Renewly-Đ を開くときに指紋・顔認証・画面ロックを求め、パスポートや在留カードの写真を守ります。'],
        },
        {
          id: 'widget', title: 'ホーム画面のウィジェット', img: 'widget', wide: true, badge: 'NEW',
          body: ['アプリを開かなくても、いちばん近い期限がホーム画面でわかります。パートナーがいま大事なことを伝え、天気・次のごみの日・もうすぐの支払いも表示します。'],
          steps: ['**iPhone**: ホーム画面の空いている所を長押しし、「**編集**」(または「**＋**」) から Renewly-Đ を探して、小・中・大を選びます。', '**Android**: ホーム画面を長押しして「**ウィジェット**」から Renewly-Đ を探し、小 (2×2) か横長 (4×2) を選びます。縦に伸ばすと、表示する件数が増えます。', 'ウィジェットを押すと、その内容の画面が開きます。'],
          tips: ['ウィジェットは約 1 週間先まで自動で切り替わります。ときどきアプリを開くと、最新の内容になります。', '「アプリのロック」をオンにしていても、ウィジェットは画面を見た人に見えます。見せたくないときはウィジェットを外してください。'],
        },
        {
          id: 'family', title: '家族', img: 'family',
          body: ['配偶者・子ども・両親の書類も、同じアプリで管理できます。書類はそれぞれ 1 人に結びつきます。'],
          steps: ['「**設定 → 家族**」を開きます。', '「**家族を追加**」を押し、名前と続柄を入力します。'],
        },
        {
          id: 'backup', title: 'バックアップと同期', img: 'backup',
          body: ['データはスマホの中にだけあります。機種変更の前に、必ずバックアップしてください。'],
          steps: ['「**バックアップを書き出す**」: すべての書類・家族・写真を 1 つのファイルに保存します。Google ドライブやパソコンに保管し、新しいスマホで「**ファイルから復元**」します。', '「**Google ドライブで同期**」(iPhone では iCloud も): 同期のパスワードを入れてログインすると、スマホやタブレットで同じ一覧を使えます。データはそのパスワードで暗号化されます。'],
          tips: ['同期のパスワードはすべての端末で同じものを使います。忘れるとドライブのデータは復元できません。', '同期したデータを消すには、設定の「**Google Drive のデータを削除**」(または **iCloud**) を使います。この端末の記録は残ります。'],
        },
        {
          id: 'settings', title: '国・言語・外観', img: 'settings',
          body: ['「**設定**」では、住んでいる国 (祝日や手続きに使います)、表示言語、ライト／ダーク、アプリの色、ホームに表示する内容を選べます。', '「**スタイル**」でアプリ全体をマンガのページに、「**下のメニュー**」で浮かせるか下端にぴったりかを選べます。画面の上には、天気・支払い期限・為替など今知りたい情報が出ます。タップで開き、「**ヘッダーに情報を表示**」でオフにできます。', 'アプリは広告によって無料で提供しています。「**設定 → 広告**」から、月額プランで広告を非表示にできます。'],
        },
      ],
    },
  },
};
