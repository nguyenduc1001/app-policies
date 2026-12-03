// お薬手帳 PHR — 使い方ガイドの内容。画像: store-shots/guide-raw/phr/<lang>/<img>.png (okusuri-phr.com のサンプルデータ)
module.exports = {
  name: 'お薬手帳 PHR',
  icon: 'D:/Codes/app-policies/apps/img/phr.png',
  accent: '#16a34a',
  accentDark: '#4ade80',
  soft: '#dcfce7',
  terms: true,
  text: {
    en: {
      intro:
        'お薬手帳 PHR keeps the medicines from every clinic and pharmacy in one notebook, together with your appointments, test results, vaccinations and allergies. No account is needed: your records stay on your device. This guide walks through each screen.',
      sections: [
        {
          id: 'start', title: 'Getting started', img: 'home',
          body: ['Open the app (iPhone app or the web version at okusuri-phr.com), enter your name or a nickname and tap **Get started**. To look around first, tap **Try with sample data**.', '**Home** shows today’s medicines, upcoming visits and anything that needs your attention.'],
          steps: ['Tap **Taken** next to a dose when you take it.', 'The bar at the bottom shows how many doses you took in the last 7 days.'],
          tips: ['The name at the top right switches between family members.'],
        },
        {
          id: 'medicines', title: 'Adding medicines', img: 'okusuri',
          body: ['Open the **Medications** tab. Medicines you are taking now are listed first, with every prescription below, grouped by clinic and pharmacy.'],
          steps: ['**Scan**: photograph a prescription, drug information sheet or label (see the next section).', '**Enter**: type the name, dose, how to take it and the number of days.', '**OTC**: record medicines you bought without a prescription.'],
          tips: ['The app estimates which medicines you are still taking from the number of days prescribed.'],
        },
        {
          id: 'scan', title: 'Scanning a prescription', img: 'scan',
          body: ['Most Japanese pharmacies print a QR code (JAHIS) on the drug information sheet. Scanning it records every medicine exactly.'],
          steps: ['Tap **Scan QR code** and point the camera at the code, or pick a photo.', 'No QR code? Use **Read a medicine sticker**: the text is read on your device to fill in the name, dose, directions and days.', 'Compare each medicine with the photo, correct anything that is wrong, then save.'],
          tips: ['Use a bright place and hold the paper flat. Scan one sheet at a time.'],
        },
        {
          id: 'reminders', title: 'Dose reminders', img: 'notifications',
          body: ['Reminders are made from the directions, such as “after breakfast”. Times can be changed for each medicine.'],
          steps: ['Allow notifications when the app asks.', 'When a reminder comes, tap **Taken**. Missed doses appear in **Notifications**.', 'For medicines taken only when needed (頓服), a timer reminds you when the next dose is allowed.'],
        },
        {
          id: 'interactions', title: 'Interaction check', img: 'interactions',
          body: ['For about 50 common ingredients, the app points out duplicate ingredients, medicines of the same group, known interactions and past allergies.', 'You can also check an over-the-counter medicine before you buy it.'],
          tips: ['This is for reference only and does not cover every combination. Ask your doctor or pharmacist before changing how you take a medicine.'],
        },
        {
          id: 'timeline', title: 'Timeline and medical records', img: 'timeline',
          body: ['The **Timeline** tab shows visits, illnesses, prescriptions, medicine changes, test results and vaccinations, year by year.'],
          steps: ['Tap **Visits & illness**, **Test results** or **Vaccinations** at the top to add a record.', 'Use the filters to show only one kind of record.'],
        },
        {
          id: 'health', title: 'Health records', img: 'vitals',
          body: ['The **Health** tab keeps blood pressure, blood sugar, weight, steps and more. Tap a card to see its history as a chart.'],
          tips: ['You can import readings from a blood pressure monitor or scale through Bluetooth or a CSV file.'],
        },
        {
          id: 'appointments', title: 'Appointments', img: 'appointments',
          body: ['Under **My page → Appointments**, add visits to the clinic and days to collect medicine. You get a reminder the day before.'],
          steps: ['Tap **Add appointment**, choose the date, time and clinic.', 'After the visit, tap **Mark done** to move it to the timeline.'],
        },
        {
          id: 'emergency', title: 'Emergency medical info', img: 'emergency',
          body: ['Blood type, allergies, past adverse reactions, conditions, current medicines and emergency contacts on one screen, to show to paramedics or a doctor.'],
          tips: ['Fill this in now, while you are well, for yourself and each family member.'],
        },
        {
          id: 'family', title: 'Family', img: 'family',
          body: ['Each family member has their own notebook, health records and reminders. Switch between them with the name at the top of every screen.'],
          steps: ['Open **My page → Family**.', 'Enter a name, choose the relationship and tap **Add and switch**.'],
        },
        {
          id: 'expenses', title: 'Medical expenses', img: 'expenses',
          body: ['Record what you paid at clinics and pharmacies. The yearly total helps with Japan’s medical expense deduction (医療費控除), and you can export a CSV in the format of the tax office’s statement.'],
        },
        {
          id: 'settings', title: 'Settings, backup and sync', img: 'settings',
          body: ['In **Settings** you can change the display language (日本語, English, Tiếng Việt), text size and light or dark mode.'],
          steps: ['**Back up**: export a file and keep it somewhere safe (cloud storage or a computer). Restore it on a new phone.', '**Sync**: turn on iCloud or Google Drive sync with a password to use the same records on your phone, tablet and computer. The data is encrypted with that password.'],
          tips: ['Use the same sync password on every device. If you forget it, the synced copy cannot be read.'],
        },
        {
          id: 'install', title: 'Using the web version', img: 'install',
          body: ['In a web browser on a computer, tablet or phone, open okusuri-phr.com and add it to your home screen to use it like an app, also offline.'],
          tips: ['On iPhone, use the App Store app. In Safari, data of a website that is not opened for a while can be erased; adding it to the Home Screen prevents this.'],
        },
      ],
    },
    vi: {
      intro:
        'PHR: Sổ tay thuốc gom thuốc từ mọi bệnh viện, nhà thuốc vào một sổ, cùng lịch khám, kết quả xét nghiệm, tiêm chủng và dị ứng. Không cần đăng nhập: dữ liệu nằm trên máy của bạn. Hướng dẫn này đi qua từng màn hình.',
      sections: [
        {
          id: 'start', title: 'Bắt đầu', img: 'home',
          body: ['Mở app (app iPhone hoặc bản web okusuri-phr.com), nhập tên hoặc biệt danh rồi bấm **Bắt đầu**. Muốn xem thử trước thì bấm **Dùng thử với dữ liệu mẫu**.', '**Trang chủ** hiện thuốc hôm nay, lịch khám sắp tới và những việc cần chú ý.'],
          steps: ['Uống xong thì bấm **Đã uống** cạnh lần uống đó.', 'Thanh phía dưới cho biết bạn đã uống bao nhiêu lần trong 7 ngày qua.'],
          tips: ['Tên ở góc trên bên phải dùng để chuyển giữa các thành viên trong gia đình.'],
        },
        {
          id: 'medicines', title: 'Thêm thuốc', img: 'okusuri',
          body: ['Mở tab **Sổ thuốc**. Thuốc đang dùng hiện trước, bên dưới là mọi đơn thuốc, chia theo bệnh viện và nhà thuốc.'],
          steps: ['**Chụp ảnh**: chụp đơn thuốc, tờ hướng dẫn hoặc tem thuốc (xem mục sau).', '**Nhập tay**: gõ tên, liều, cách dùng và số ngày.', '**Thuốc không kê đơn**: ghi thuốc bạn tự mua.'],
          tips: ['App ước tính thuốc nào bạn còn đang dùng dựa theo số ngày được kê.'],
        },
        {
          id: 'scan', title: 'Quét đơn thuốc', img: 'scan',
          body: ['Phần lớn nhà thuốc ở Nhật in mã QR (JAHIS) trên tờ hướng dẫn thuốc. Quét mã này thì mọi thuốc được lưu chính xác.'],
          steps: ['Bấm **Quét mã QR** rồi đưa camera vào mã, hoặc chọn ảnh có sẵn.', 'Không có mã QR: dùng **Đọc tem thuốc**. Chữ được đọc ngay trên máy để điền tên, liều, cách dùng và số ngày.', 'So từng thuốc với ảnh, sửa chỗ sai rồi lưu.'],
          tips: ['Chụp ở chỗ sáng, để giấy phẳng. Mỗi lần quét một tờ.'],
        },
        {
          id: 'reminders', title: 'Nhắc uống thuốc', img: 'notifications',
          body: ['Lời nhắc được tạo từ cách dùng, ví dụ “sau bữa sáng”. Có thể đổi giờ cho từng thuốc.'],
          steps: ['Cho phép thông báo khi app hỏi.', 'Khi có nhắc, bấm **Đã uống**. Lần quên uống hiện trong **Thông báo**.', 'Với thuốc uống khi cần (頓服), app hẹn giờ báo khi được uống lần tiếp theo.'],
        },
        {
          id: 'interactions', title: 'Kiểm tra tương tác', img: 'interactions',
          body: ['Với khoảng 50 hoạt chất thường gặp, app chỉ ra trùng hoạt chất, trùng nhóm thuốc, tương tác đã biết và tiền sử dị ứng.', 'Bạn cũng kiểm tra được thuốc không kê đơn trước khi mua.'],
          tips: ['Chỉ để tham khảo, không bao quát mọi trường hợp. Hãy hỏi bác sĩ, dược sĩ trước khi thay đổi cách dùng thuốc.'],
        },
        {
          id: 'timeline', title: 'Dòng thời gian và hồ sơ y tế', img: 'timeline',
          body: ['Tab **Dòng thời gian** hiện lần khám, bệnh, đơn thuốc, thay đổi thuốc, kết quả xét nghiệm và tiêm chủng theo từng năm.'],
          steps: ['Bấm **Khám & bệnh**, **Kết quả xét nghiệm** hoặc **Tiêm chủng** ở trên cùng để thêm hồ sơ.', 'Dùng bộ lọc để chỉ xem một loại hồ sơ.'],
        },
        {
          id: 'health', title: 'Chỉ số sức khỏe', img: 'vitals',
          body: ['Tab **Sức khỏe** lưu huyết áp, đường huyết, cân nặng, số bước và nhiều chỉ số khác. Chạm vào một thẻ để xem biểu đồ.'],
          tips: ['Có thể nhập số đo từ máy đo huyết áp, cân qua Bluetooth hoặc file CSV.'],
        },
        {
          id: 'appointments', title: 'Lịch khám', img: 'appointments',
          body: ['Trong **Trang của tôi → Lịch khám**, thêm lịch đi khám và ngày lấy thuốc. App nhắc trước một ngày.'],
          steps: ['Bấm **Thêm lịch hẹn**, chọn ngày, giờ và nơi khám.', 'Khám xong, bấm **Đánh dấu đã xong** để chuyển vào dòng thời gian.'],
        },
        {
          id: 'emergency', title: 'Thông tin y tế khẩn cấp', img: 'emergency',
          body: ['Nhóm máu, dị ứng, tiền sử dị ứng thuốc, bệnh nền, thuốc đang dùng và người liên hệ khẩn cấp trên một màn hình, để đưa cho nhân viên cấp cứu hoặc bác sĩ.'],
          tips: ['Hãy điền ngay khi còn khỏe, cho bạn và từng người trong nhà.'],
        },
        {
          id: 'family', title: 'Gia đình', img: 'family',
          body: ['Mỗi người trong nhà có sổ thuốc, hồ sơ sức khỏe và lời nhắc riêng. Chuyển người bằng tên ở đầu mỗi màn hình.'],
          steps: ['Mở **Trang của tôi → Gia đình**.', 'Nhập tên, chọn quan hệ rồi bấm **Thêm và chuyển sang**.'],
        },
        {
          id: 'expenses', title: 'Chi phí y tế', img: 'expenses',
          body: ['Ghi số tiền đã trả ở bệnh viện, nhà thuốc. Tổng theo năm giúp làm khấu trừ chi phí y tế (医療費控除), và có thể xuất file CSV theo mẫu bảng kê của cục thuế.'],
        },
        {
          id: 'settings', title: 'Cài đặt, sao lưu và đồng bộ', img: 'settings',
          body: ['Trong **Cài đặt** có thể đổi ngôn ngữ hiển thị (日本語, English, Tiếng Việt), cỡ chữ và giao diện sáng/tối.'],
          steps: ['**Sao lưu**: xuất ra file và cất ở nơi an toàn (lưu trữ đám mây hoặc máy tính). Khôi phục file đó trên máy mới.', '**Đồng bộ**: bật đồng bộ iCloud hoặc Google Drive với một mật khẩu để dùng chung dữ liệu trên điện thoại, máy tính bảng và máy tính. Dữ liệu được mã hóa bằng mật khẩu đó.'],
          tips: ['Dùng cùng một mật khẩu đồng bộ trên mọi máy. Nếu quên mật khẩu thì không đọc lại được bản đã đồng bộ.'],
        },
        {
          id: 'install', title: 'Dùng bản web', img: 'install',
          body: ['Trên trình duyệt của máy tính, máy tính bảng hay điện thoại, mở okusuri-phr.com rồi thêm vào màn hình chính để dùng như app, kể cả khi không có mạng.'],
          tips: ['Trên iPhone, hãy dùng app trên App Store. Với Safari, dữ liệu của trang web lâu ngày không mở có thể bị xóa; thêm vào màn hình chính sẽ tránh được việc này.'],
        },
      ],
    },
    ja: {
      intro:
        'お薬手帳 PHR は、病院・薬局ごとに分かれたお薬を 1 冊にまとめ、通院の予定・検査結果・予防接種・アレルギーもいっしょに記録できるアプリです。ログインは不要で、記録は端末の中に保存されます。このページでは画面ごとの使い方をご紹介します。',
      sections: [
        {
          id: 'start', title: 'はじめに', img: 'home',
          body: ['アプリ (iPhone 版、または Web 版 okusuri-phr.com) を開き、お名前 (ニックネームでも可) を入れて「**はじめる**」を押します。先に試したいときは「**サンプルデータで試す**」を押してください。', '「**ホーム**」には、今日のお薬・これからの予定・確認が必要なことが表示されます。'],
          steps: ['お薬を飲んだら、その回の「**飲んだ**」を押します。', '下のグラフで、この 7 日間に飲めた回数を確認できます。'],
          tips: ['右上の名前で、家族の記録に切り替えられます。'],
        },
        {
          id: 'medicines', title: 'お薬を登録する', img: 'okusuri',
          body: ['「**お薬手帳**」タブを開きます。いま飲んでいるお薬が上に、その下に病院・薬局ごとの処方が並びます。'],
          steps: ['「**撮影して登録**」: 処方箋・お薬の説明書・薬袋を撮影します (次の項目)。', '「**手で入力**」: 薬の名前・量・飲み方・日数を入力します。', '「**市販薬**」: 処方箋なしで買ったお薬を記録します。'],
          tips: ['処方された日数から、いま飲んでいるお薬を自動で判断します。'],
        },
        {
          id: 'scan', title: '処方箋を読み取る', img: 'scan',
          body: ['多くの薬局では、お薬の説明書に QR コード (JAHIS) が印刷されています。読み取ると、すべてのお薬が正確に登録されます。'],
          steps: ['「**QR コードを読み取る**」を押してカメラを向けるか、写真を選びます。', 'QR コードがないときは「**お薬のシールを読み取る**」。文字は端末の中で読み取り、名前・量・飲み方・日数を入力します。', '写真と見比べて、違うところを直してから保存します。'],
          tips: ['明るい場所で、紙を平らにして撮影してください。1 枚ずつ読み取ります。'],
        },
        {
          id: 'reminders', title: '飲む時間のお知らせ', img: 'notifications',
          body: ['「朝食後」などの飲み方から、お知らせの時刻を自動で作ります。時刻はお薬ごとに変えられます。'],
          steps: ['アプリが通知の許可を求めたら「許可」を選びます。', 'お知らせが来たら「**飲んだ**」を押します。飲み忘れは「**通知**」に残ります。', '頓服薬は、次に飲める時刻をタイマーでお知らせします。'],
        },
        {
          id: 'interactions', title: '飲み合わせチェック', img: 'interactions',
          body: ['よく使われる約 50 成分について、同じ成分の重複・同じ種類の薬・飲み合わせ・過去のアレルギーをお知らせします。', '市販薬を買う前に確認することもできます。'],
          tips: ['参考情報です。すべての組み合わせを確認できるわけではありません。飲み方を変える前に、医師・薬剤師にご相談ください。'],
        },
        {
          id: 'timeline', title: '経過と医療の記録', img: 'timeline',
          body: ['「**経過**」タブでは、受診・病気・処方・お薬の変更・検査結果・予防接種を年ごとに確認できます。'],
          steps: ['上の「**受診・病気**」「**検査結果**」「**予防接種**」から記録を追加します。', '絞り込みで、種類ごとに表示できます。'],
        },
        {
          id: 'health', title: '健康記録', img: 'vitals',
          body: ['「**健康記録**」タブには、血圧・血糖値・体重・歩数などを記録します。カードを押すとグラフで推移を見られます。'],
          tips: ['血圧計・体重計の値を Bluetooth や CSV ファイルで取り込めます。'],
        },
        {
          id: 'appointments', title: '通院の予定', img: 'appointments',
          body: ['「**マイページ → 通院の予定**」で、受診日やお薬を受け取る日を登録します。前日にお知らせします。'],
          steps: ['「**予定を追加**」を押し、日時と病院を選びます。', '受診後に「**済みにする**」を押すと、経過に記録されます。'],
        },
        {
          id: 'emergency', title: '緊急時の医療情報', img: 'emergency',
          body: ['血液型・アレルギー・副作用歴・持病・飲んでいるお薬・緊急連絡先を 1 画面にまとめ、救急隊や医師に見せられます。'],
          tips: ['元気なうちに、ご自身とご家族の分を入力しておきましょう。'],
        },
        {
          id: 'family', title: '家族の記録', img: 'family',
          body: ['家族ひとりずつに、お薬手帳・健康記録・お知らせがあります。各画面の上の名前で切り替えます。'],
          steps: ['「**マイページ → 家族**」を開きます。', '名前と続柄を入れて「**追加して切り替える**」を押します。'],
        },
        {
          id: 'expenses', title: '医療費の記録', img: 'expenses',
          body: ['病院・薬局で支払った金額を記録します。年間の合計は医療費控除の目安になり、国税庁の「医療費控除の明細書」の形式で CSV に書き出せます。'],
        },
        {
          id: 'settings', title: '設定・バックアップ・同期', img: 'settings',
          body: ['「**設定**」では、表示言語 (日本語・English・Tiếng Việt)、文字の大きさ、ライト／ダークを変更できます。'],
          steps: ['**バックアップ**: ファイルに書き出して、安全な場所 (クラウドやパソコン) に保存します。新しいスマホで復元できます。', '**同期**: iCloud または Google ドライブとの同期をパスワード付きでオンにすると、スマホ・タブレット・パソコンで同じ記録を使えます。記録はそのパスワードで暗号化されます。'],
          tips: ['同期のパスワードはすべての端末で同じものを使います。忘れると同期した記録は読み出せません。'],
        },
        {
          id: 'install', title: 'Web 版を使う', img: 'install',
          body: ['パソコン・タブレット・スマホのブラウザで okusuri-phr.com を開き、ホーム画面に追加すると、アプリのように (オフラインでも) 使えます。'],
          tips: ['iPhone では App Store のアプリをお使いください。Safari では、しばらく開かないサイトのデータが消えることがあります。ホーム画面に追加すると消えません。'],
        },
      ],
    },
  },
};
