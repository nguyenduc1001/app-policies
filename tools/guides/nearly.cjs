// Nearly-Đ — nội dung hướng dẫn. Ảnh: store-shots/guide-raw/nearly/<lang>/<img>.png (bản demo: gia đình mẫu ở Tokyo)
module.exports = {
  name: 'Nearly-Đ',
  icon: 'D:/Codes/app-policies/apps/img/nearly.png',
  accent: '#16a34a',
  accentDark: '#4ade80',
  soft: '#dcfce7',
  terms: true,
  // Android screenshots: cut the status bar (95 px of 2280)
  cropTopRatio: 95 / 2280,
  text: {
    en: {
      intro:
        'Nearly-Đ lets family and friends see each other on a map, inside private groups, only when each person agrees to share. It also wakes you before your train station and tells the group when someone arrives home or at school. You always see who can see you, and you can pause at any time.',
      sections: [
        {
          id: 'map', title: 'The map', img: 'map',
          body: ['The **Map** tab shows the members of your group, their latest messages and recent arrivals and departures. Switch groups with the bubbles at the top.'],
          steps: ['**I’m here**: tell the group you arrived.', '**SOS**: send your location to everyone in the group, even while sharing is paused.', 'Tap a person on the map for directions or their battery level.'],
          tips: ['Tap the tab you are on to fold or unfold the panel and see more of the map.'],
        },
        {
          id: 'companion', title: 'Your companion on the map', badge: 'NEW',
          body: ['A companion on the **Map** tab tells you what matters now: who is on the way, who has arrived, unread messages, a paused share, or the train to catch.'],
          steps: ['Tap the character or the bubble for the next message, and the button below it to act on it, for example **See on the map**.', 'Tap the character’s name to choose between Mai, Sora, Takumi and Gen.', 'Prefer an empty map? Choose **Hide the characters** in the same window.'],
          tips: ['Change the look in **Settings → App → Appearance**: light, dark or the same as the phone, and the **App color**.'],
        },
        {
          id: 'timer', title: 'Safety timer', img: 'timer',
          body: ['Walking home late or meeting someone new? Start a timer. If you do not tap **I’m OK** before it runs out, the group is alerted with your location.'],
        },
        {
          id: 'trip', title: 'Trip and meeting halfway', img: 'trip',
          body: ['**Trip**: choose where you are going and roughly when you will arrive. The group hears when you arrive, and if you are more than 15 minutes late.', '**Meet halfway** suggests a point between you and another member.'],
        },
        {
          id: 'link', title: 'Location link', img: 'link',
          body: ['**Share link** creates a link for someone without the app (a courier, whoever picks you up). They see where you are for 1, 8 or 24 hours, until the link expires.'],
        },
        {
          id: 'route', title: 'Trains and buses: finding the way', img: 'route',
          body: ['The **Go by train** part of the **Station** tab finds the way by public transport and leads you along it until you arrive. Timetables so far: Tokyo and the whole of Kanto (with Toei buses), Paris, Berlin, trains in all of Germany, the Netherlands, Toronto, Vancouver, Montreal and Bangkok. The area follows where you are; tap its name at the top to plan for another one.'],
          steps: ['Tap **Where to?** and type a station in any spelling, or pick a place on the map. It starts from where you are.', 'The card marked **Best for you** weighs the arrival time, the changes and the walking, and learns from the journeys you choose.', 'Open a card to see where to get on, which way the train goes, when to stay on as it becomes another line, and where to get off.', 'Tap **Start**: Nearly-Đ says when to leave, then vibrates before every stop where you change or get off, even with the screen off.', 'Not needed? Turn off **Alert me before my stop** above **Start**, or tap it to choose the stops. Nearly-Đ remembers this for each way, and you can change it while riding.'],
          tips: ['**Last train** shows the latest way home. Trains with a surcharge are left out until you turn on **Extra-fee trains**.', '**Find a fair place to meet** picks the station where nobody in the group travels much longer than the others.', 'Times come from the timetable and do not include delays. The journeys it remembers stay on your phone; **Forget remembered journeys** clears them.'],
        },
        {
          id: 'station', title: 'Station alarm', img: 'station',
          body: ['**Stop alarm** in the **Station** tab wakes you before your stop in any country, even with the screen off.'],
          steps: ['Choose the country and search the station in kanji, romaji or hiragana.', 'Pick one or more distances (for example 3 km, 1 km and 500 m).', 'Tap **Start alarm**. The phone vibrates and notifies you at each distance, then the alarm turns itself off.'],
          tips: ['For a bus stop or any other place, use **Pick on the map (bus stop, any place)**.'],
        },
        {
          id: 'chat', title: 'Group chat', img: 'chat',
          body: ['The **Chat** tab has one chat per group. Send messages and photos, or a point on the map: members can tap it for directions.'],
          tips: ['Messages and photos are deleted after 90 days.'],
        },
        {
          id: 'groups', title: 'Groups and invitations', img: 'groups',
          body: ['The **Groups** tab shows each group, its members and how far everyone moved this week.'],
          steps: ['Tap **Invite someone** and send the invitation with the app you like.', 'The group owner can remove members; anyone can leave a group at any time.'],
        },
        {
          id: 'join', title: 'Creating or joining a group', img: 'join',
          steps: ['**New group**: enter a name (Family, Friends, Work…), choose an icon and tap **Create group**.', '**Join with a code**: enter the 6-digit code you received and tap **Join**.'],
        },
        {
          id: 'sharing', title: 'Pausing and your status', img: 'sharing',
          body: ['At the top of the **Settings** tab you can pause sharing with every group for 15 minutes up to “until I turn it back on”. While paused, people see that you paused.', 'Set a **Status** (driving, at work, sleeping…) so the group knows without asking.'],
        },
        {
          id: 'visibility', title: 'Who can see your location', img: 'visibility',
          body: ['For each group, choose whether it may see you and how precisely:'],
          steps: ['**Exact**: your exact spot on the map.', '**Area only**: only roughly where you are.', 'Pause one group only, for example during work hours.'],
        },
        {
          id: 'places', title: 'Places and arrival alerts', img: 'places',
          body: ['Add the group’s places, such as Home, School or Work. The group is told when someone arrives or leaves, even when the app is closed.'],
          steps: ['Tap **Add a place where you are now**, or **Pick on the map**.', 'Choose a name, an icon and a radius (100 m to 500 m).'],
        },
        {
          id: 'widget', title: 'Home screen widget', badge: 'NEW',
          body: ['See where your group is without opening the app: up to three people, each with the place or the distance and the time of their last update.'],
          steps: ['**iPhone**: touch and hold an empty part of the Home Screen, tap **Edit** (or **+**), search for Nearly-Đ and choose small or medium.', '**Android**: touch and hold the home screen, tap **Widgets** and drag Nearly-Đ (4×2) to the home screen.', 'Tap the widget to open the app.'],
          tips: ['The widget shows the group you opened last, as it was when the app last updated.', 'Anyone who can see your screen can read the widget, also when App lock is on.'],
        },
        {
          id: 'updates', title: 'Location updates and battery', img: 'updates',
          body: ['Choose how often your location is updated: **Live**, **Balanced**, **Battery saver** or **Ultra saver**.', 'Turn on **Share while the app is closed** so arrivals and departures work in the background. The phone asks for location access “Allow all the time”.'],
          tips: ['**Settings → App → Security → App lock**: ask for your fingerprint, face or screen lock when Nearly-Đ opens. Sharing, station alarms and SOS keep working while it is locked.', 'To delete your account and all its data: **Settings → App → Account → Delete account**.'],
        },
      ],
    },
    vi: {
      intro:
        'Nearly-Đ giúp gia đình và bạn bè thấy nhau trên bản đồ, trong các nhóm riêng tư, chỉ khi mỗi người đồng ý chia sẻ. App còn báo thức trước ga cần xuống và báo cho nhóm khi ai đó về nhà hay đến trường. Bạn luôn thấy ai đang xem vị trí của mình và có thể tạm dừng bất cứ lúc nào.',
      sections: [
        {
          id: 'map', title: 'Bản đồ', img: 'map',
          body: ['Tab **Bản đồ** hiện các thành viên trong nhóm, lời nhắn mới nhất và các lần đến/rời gần đây. Đổi nhóm bằng các bong bóng ở trên cùng.'],
          steps: ['**Đã đến nơi**: báo cho nhóm là bạn đã tới.', '**SOS**: gửi vị trí của bạn cho mọi người trong nhóm, kể cả khi đang tạm dừng chia sẻ.', 'Chạm vào một người trên bản đồ để xem đường đi hoặc mức pin.'],
          tips: ['Chạm lại vào tab đang mở để thu gọn hoặc mở bảng, xem bản đồ rộng hơn.'],
        },
        {
          id: 'companion', title: 'Người đồng hành trên bản đồ', badge: 'MỚI',
          body: ['Nhân vật ở tab **Bản đồ** nói điều cần biết lúc đó: ai đang trên đường, ai vừa tới, tin nhắn chưa đọc, đang tạm dừng chia sẻ, hay chuyến tàu cần bắt.'],
          steps: ['Chạm vào nhân vật hoặc bong bóng để xem câu tiếp, bấm nút bên dưới để làm ngay, ví dụ **Xem trên bản đồ**.', 'Chạm vào tên nhân vật để chọn Mai, Sora, Takumi hoặc Ông Gen.', 'Muốn bản đồ trống: chọn **Không hiện nhân vật** trong cùng cửa sổ đó.'],
          tips: ['Đổi giao diện ở **Cài đặt → Ứng dụng → Giao diện**: sáng, tối hoặc theo máy, và **Màu ứng dụng**.'],
        },
        {
          id: 'timer', title: 'Hẹn giờ an toàn', img: 'timer',
          body: ['Đi về khuya hay gặp người lạ? Bật hẹn giờ. Nếu bạn không bấm **Tôi ổn** trước khi hết giờ, nhóm sẽ được báo kèm vị trí của bạn.'],
        },
        {
          id: 'trip', title: 'Chuyến đi và gặp ở giữa', img: 'trip',
          body: ['**Chuyến đi**: chọn nơi đến và khoảng bao lâu nữa tới. Nhóm được báo khi bạn đến nơi, và nếu bạn trễ hơn 15 phút.', '**Gặp ở giữa** gợi ý một điểm nằm giữa bạn và một thành viên khác.'],
        },
        {
          id: 'link', title: 'Link xem vị trí', img: 'link',
          body: ['**Gửi link** tạo một đường link cho người không có app (shipper, người đón…). Họ xem được vị trí của bạn trong 1, 8 hoặc 24 giờ, đến khi link hết hạn.'],
        },
        {
          id: 'route', title: 'Tìm đường đi tàu, xe buýt', img: 'route',
          body: ['Phần **Đi tàu** trong tab **Tàu xe** tìm đường đi bằng phương tiện công cộng rồi dẫn bạn từng bước cho tới nơi. Hiện có bảng giờ của: Tokyo và cả vùng Kanto (cùng xe buýt Toei), Paris, Berlin, đường sắt toàn nước Đức, Hà Lan, Toronto, Vancouver, Montréal và Bangkok. App tự chọn vùng theo chỗ bạn đứng; bấm tên vùng ở trên cùng để xem vùng khác.'],
          steps: ['Bấm ô điểm đến rồi gõ tên ga theo cách viết nào cũng được, hoặc chọn một điểm trên bản đồ. Điểm đi là chỗ bạn đang đứng.', 'Thẻ **Hợp với bạn nhất** cân nhắc giờ tới nơi, số lần đổi tàu và quãng đi bộ, và học dần từ những tuyến bạn hay chọn.', 'Mở thẻ để xem lên ở đâu, tàu chạy về hướng nào, lúc nào cứ ngồi yên vì tàu chạy tiếp sang tuyến khác, và xuống ở đâu.', 'Bấm **Bắt đầu đi**: Nearly-Đ nhắc giờ ra khỏi nhà, rồi rung trước mỗi ga bạn phải đổi tàu hoặc xuống, kể cả khi tắt màn hình.', 'Không cần báo? Tắt **Báo khi tới ga xuống** ngay trên nút bắt đầu, hoặc bấm vào để chọn từng ga. App nhớ lựa chọn này cho từng tuyến, và đang đi vẫn đổi được.'],
          tips: ['**Chuyến cuối** cho biết cách về nhà muộn nhất. Tàu phải trả thêm tiền chỉ hiện khi bạn bật **Tàu thu thêm phí**.', '**Tìm chỗ hẹn công bằng** chọn ga mà không ai trong nhóm phải đi lâu hơn hẳn người khác.', 'Giờ tàu lấy theo bảng giờ, chưa tính tàu trễ. Các tuyến đã nhớ chỉ nằm trên điện thoại của bạn; bấm **Xoá các tuyến đã nhớ** để xoá.'],
        },
        {
          id: 'station', title: 'Báo thức xuống ga', img: 'station',
          body: ['Phần **Báo ga** trong tab **Tàu xe** đánh thức bạn trước ga cần xuống, ở nước nào cũng được, kể cả khi đang tắt màn hình.'],
          steps: ['Chọn quốc gia rồi tìm ga bằng kanji, romaji hoặc hiragana.', 'Chọn một hoặc nhiều khoảng cách (ví dụ 3 km, 1 km và 500 m).', 'Bấm **Bắt đầu báo**. Điện thoại rung và thông báo ở từng mốc, rồi tự tắt báo thức.'],
          tips: ['Với trạm xe buýt hay điểm bất kỳ, dùng **Chọn trên bản đồ (xe buýt, điểm bất kỳ)**.'],
        },
        {
          id: 'chat', title: 'Chat nhóm', img: 'chat',
          body: ['Tab **Chat** có một cuộc trò chuyện cho mỗi nhóm. Gửi lời nhắn, ảnh, hoặc một điểm trên bản đồ: thành viên chạm vào để xem đường đi.'],
          tips: ['Tin nhắn và ảnh được xóa sau 90 ngày.'],
        },
        {
          id: 'groups', title: 'Nhóm và lời mời', img: 'groups',
          body: ['Tab **Nhóm** hiện từng nhóm, các thành viên và quãng đường mọi người đi trong tuần.'],
          steps: ['Bấm **Mời người vào nhóm** rồi gửi lời mời qua app bạn muốn.', 'Người tạo nhóm có thể xóa thành viên; ai cũng có thể rời nhóm bất cứ lúc nào.'],
        },
        {
          id: 'join', title: 'Tạo nhóm hoặc vào nhóm', img: 'join',
          steps: ['**Tạo nhóm mới**: nhập tên (Gia đình, Bạn bè, Công ty…), chọn biểu tượng rồi bấm **Tạo nhóm**.', '**Vào nhóm bằng mã**: nhập mã 6 số bạn nhận được rồi bấm **Vào nhóm**.'],
        },
        {
          id: 'sharing', title: 'Tạm dừng và trạng thái', img: 'sharing',
          body: ['Ở đầu tab **Cài đặt**, bạn có thể tạm dừng chia sẻ với mọi nhóm từ 15 phút đến “đến khi tôi bật lại”. Khi tạm dừng, mọi người thấy là bạn đang tạm dừng.', 'Đặt **Trạng thái** (đang lái xe, đang làm, đang ngủ…) để nhóm biết mà không cần hỏi.'],
        },
        {
          id: 'visibility', title: 'Ai đang xem vị trí của bạn', img: 'visibility',
          body: ['Với từng nhóm, chọn nhóm đó có được thấy bạn không, và thấy chính xác đến đâu:'],
          steps: ['**Chính xác**: đúng chỗ bạn đang đứng.', '**Chỉ khu vực**: chỉ biết bạn ở khu vực nào.', 'Tạm dừng riêng một nhóm, ví dụ trong giờ làm.'],
        },
        {
          id: 'places', title: 'Địa điểm và báo đến/rời', img: 'places',
          body: ['Thêm các địa điểm của nhóm như Nhà, Trường, Chỗ làm. Nhóm được báo khi có người đến hoặc rời, kể cả khi app đã đóng.'],
          steps: ['Bấm **Thêm địa điểm tại vị trí hiện tại của bạn**, hoặc **Chọn trên bản đồ**.', 'Đặt tên, chọn biểu tượng và bán kính (100 m đến 500 m).'],
        },
        {
          id: 'widget', title: 'Widget ở màn hình chính', badge: 'MỚI',
          body: ['Xem cả nhóm đang ở đâu mà không cần mở app: tối đa ba người, kèm địa điểm hoặc khoảng cách và giờ cập nhật gần nhất.'],
          steps: ['**iPhone**: nhấn giữ chỗ trống trên màn hình chính, bấm **Sửa** (hoặc **+**), tìm Nearly-Đ rồi chọn cỡ nhỏ hoặc vừa.', '**Android**: nhấn giữ màn hình chính, bấm **Tiện ích** rồi kéo Nearly-Đ (4×2) ra màn hình.', 'Chạm vào widget để mở app.'],
          tips: ['Widget hiện nhóm bạn mở gần nhất, theo lần app cập nhật cuối.', 'Ai nhìn thấy màn hình cũng đọc được widget, kể cả khi đã bật Khóa ứng dụng.'],
        },
        {
          id: 'updates', title: 'Cập nhật vị trí và pin', img: 'updates',
          body: ['Chọn mức cập nhật vị trí: **Trực tiếp**, **Cân bằng**, **Tiết kiệm pin** hoặc **Siêu tiết kiệm**.', 'Bật **Chia sẻ cả khi đóng app** để báo đến/rời chạy cả khi app đóng. Điện thoại sẽ hỏi quyền vị trí “Luôn cho phép”.'],
          tips: ['**Cài đặt → Ứng dụng → Bảo mật → Khóa ứng dụng**: yêu cầu vân tay, khuôn mặt hoặc mã khóa màn hình khi mở Nearly-Đ. Chia sẻ vị trí, báo ga và SOS vẫn chạy khi khóa.', 'Xóa tài khoản và toàn bộ dữ liệu: **Cài đặt → Ứng dụng → Tài khoản → Xoá tài khoản**.'],
        },
      ],
    },
    ja: {
      intro:
        'Nearly-Đ は、家族や友だちが、本人が共有に同意しているときだけ、プライベートなグループの中で地図上の居場所を確認できるアプリです。降りる駅の前に起こしてくれたり、家や学校に着いたことをグループに知らせたりもします。誰があなたの位置を見られるかはいつでも確認でき、すぐに一時停止できます。',
      sections: [
        {
          id: 'map', title: '地図', img: 'map',
          body: ['「**マップ**」タブには、グループのメンバー、最新のメッセージ、最近の到着・出発が表示されます。上の吹き出しでグループを切り替えます。'],
          steps: ['「**着いたよ**」: 到着したことをグループに知らせます。', '「**SOS**」: 共有を一時停止していても、あなたの位置をグループ全員に送ります。', '地図上の人を押すと、道順や電池残量を確認できます。'],
          tips: ['表示中のタブをもう一度押すと、パネルを畳んだり開いたりできます。'],
        },
        {
          id: 'companion', title: '地図の上の見守り役', badge: 'NEW',
          body: ['「**マップ**」タブのキャラクターが、移動中の人、到着した人、未読メッセージ、共有の一時停止、乗る電車など、いま大事なことを教えてくれます。'],
          steps: ['キャラクターか吹き出しを押すと次のひとことへ。下のボタン (「**地図で見る**」など) ですぐ操作できます。', '名前を押すと、マイ・ソラ・タクミ・ゲンから選べます。', '地図だけにしたいときは、同じ画面で「**キャラクターを表示しない**」を選びます。'],
          tips: ['「**設定 → アプリ → 外観**」で、ライト・ダーク・自動と「**アプリの色**」を変えられます。'],
        },
        {
          id: 'timer', title: '安全タイマー', img: 'timer',
          body: ['夜道を帰るときや初めての人と会うときに。時間までに「**大丈夫**」を押さないと、あなたの位置がグループに通知されます。'],
        },
        {
          id: 'trip', title: '移動と中間地点', img: 'trip',
          body: ['「**移動**」: 行き先とだいたいの到着時間を選びます。到着したとき、15 分以上遅れたときにグループへ知らせます。', '「**中間で会う**」は、ほかのメンバーとの中間地点を提案します。'],
        },
        {
          id: 'link', title: '位置情報リンク', img: 'link',
          body: ['「**リンク共有**」で、アプリを持っていない人 (配達員、迎えの人など) 向けのリンクを作れます。1・8・24 時間、期限が来るまであなたの位置を見られます。'],
        },
        {
          id: 'route', title: '電車・バスの乗換案内', img: 'route',
          body: ['「**電車・バス**」タブの「**乗換案内**」は、電車やバスの経路を探し、到着までひとつずつ案内します。対応エリア：東京と関東全域 (都営バスを含む)、パリ、ベルリン、ドイツ全国の鉄道、オランダ、トロント、バンクーバー、モントリオール、バンコク。エリアは今いる場所に合わせて変わります。ほかのエリアを調べるには、いちばん上のエリア名をタップしてください。'],
          steps: ['行き先を押して駅名を入力するか (漢字・ひらがな・ローマ字)、地図で場所を選びます。出発地は現在地です。', '「**おすすめ**」は到着時刻・乗り換え・歩く距離のバランスで選び、よく選ぶ経路から好みを覚えます。', 'カードを開くと、乗る駅、行き先の方面、直通でそのまま乗っていてよい駅、降りる駅がわかります。', '「**この経路で行く**」を押すと、出発時刻をお知らせし、乗り換える駅と降りる駅の手前で振動します。画面が消えていても動きます。', 'お知らせがいらないときは、ボタンの上の「**降りる駅の手前で知らせる**」をオフに。タップすれば駅ごとに選べます。経路ごとに覚え、乗車中でも変えられます。'],
          tips: ['「**終電**」で、いちばん遅い帰り方がわかります。追加料金のかかる列車は「**有料列車**」をオンにしたときだけ表示します。', '「**みんなに公平な待ち合わせ駅**」は、グループの誰かだけが遠くならない駅を選びます。', '時刻は時刻表によるもので、遅延は反映されません。覚えた経路は端末の中だけに保存され、「**覚えた経路を消す**」で消せます。'],
        },
        {
          id: 'station', title: '駅アラーム', img: 'station',
          body: ['「**電車・バス**」タブの「**降車アラーム**」は、どの国でも、画面が消えていても、降りる駅の前に知らせます。'],
          steps: ['国・地域を選び、駅名を漢字・ローマ字・ひらがなで検索します。', '知らせる距離を 1 つ以上選びます (例: 3 km・1 km・500 m)。', '「**アラームを開始**」を押すと、それぞれの距離で振動と通知でお知らせし、最後に自動で止まります。'],
          tips: ['バス停などは「**地図で選ぶ（バス停・任意の場所）**」から設定できます。'],
        },
        {
          id: 'chat', title: 'グループチャット', img: 'chat',
          body: ['「**チャット**」タブには、グループごとのチャットがあります。メッセージや写真、地図上の地点を送れます。地点を押すと道順を表示します。'],
          tips: ['メッセージと写真は 90 日後に削除されます。'],
        },
        {
          id: 'groups', title: 'グループと招待', img: 'groups',
          body: ['「**グループ**」タブでは、グループごとのメンバーと、今週みんなが移動した距離を確認できます。'],
          steps: ['「**メンバーを招待**」を押し、好きなアプリで招待を送ります。', '作成者はメンバーを外せます。誰でもいつでもグループを抜けられます。'],
        },
        {
          id: 'join', title: 'グループを作る・参加する', img: 'join',
          steps: ['「**新しいグループ**」: 名前 (家族、友だち、職場など) を入れ、アイコンを選んで「**グループを作る**」を押します。', '「**コードで参加**」: 受け取った 6 桁のコードを入れて「**参加する**」を押します。'],
        },
        {
          id: 'sharing', title: '一時停止とステータス', img: 'sharing',
          body: ['「**設定**」タブの上部で、すべてのグループとの共有を 15 分から「自分でオンにするまで」一時停止できます。一時停止中であることはメンバーに表示されます。', '「**ステータス**」(運転中、仕事中、睡眠中など) を設定すると、聞かれなくても伝わります。'],
        },
        {
          id: 'visibility', title: 'あなたの位置が見える人', img: 'visibility',
          body: ['グループごとに、見せるかどうかと、どのくらい正確に見せるかを選べます。'],
          steps: ['「**正確な位置**」: 地図上の正確な場所。', '「**エリアのみ**」: だいたいの場所だけ。', '勤務時間中など、このグループだけ一時停止することもできます。'],
        },
        {
          id: 'places', title: '場所と到着のお知らせ', img: 'places',
          body: ['自宅・学校・職場など、グループの場所を登録します。誰かが着いたり出発したりすると、アプリを閉じていてもグループに知らせます。'],
          steps: ['「**今いる場所を追加**」または「**地図で選ぶ**」を押します。', '名前・アイコン・半径 (100 m〜500 m) を選びます。'],
        },
        {
          id: 'widget', title: 'ホーム画面のウィジェット', badge: 'NEW',
          body: ['アプリを開かなくても、グループのみんながどこにいるかわかります。3 人まで、場所または距離と、最後に更新した時刻を表示します。'],
          steps: ['**iPhone**: ホーム画面の空いている所を長押しし、「**編集**」(または「**＋**」) から Nearly-Đ を探して、小か中を選びます。', '**Android**: ホーム画面を長押しして「**ウィジェット**」から Nearly-Đ (4×2) を置きます。', 'ウィジェットを押すとアプリが開きます。'],
          tips: ['最後に開いたグループの、アプリが最後に更新したときの様子を表示します。', '「アプリのロック」をオンにしていても、ウィジェットは画面を見た人に見えます。'],
        },
        {
          id: 'updates', title: '位置情報の更新と電池', img: 'updates',
          body: ['位置を更新する頻度を「**リアルタイム**」「**バランス**」「**省電力**」「**超省電力**」から選びます。', '「**アプリを閉じても共有**」をオンにすると、アプリを閉じていても到着・出発をお知らせできます。位置情報の「常に許可」が必要です。'],
          tips: ['「**設定 → アプリ → セキュリティ → アプリのロック**」をオンにすると、Nearly-Đ を開くときに指紋・顔認証・画面ロックを求めます。ロック中も位置情報の共有・駅アラーム・SOS は動きます。', 'アカウントとすべてのデータを削除するには「**設定 → アプリ → アカウント → アカウントを削除**」。'],
        },
      ],
    },
  },
};
