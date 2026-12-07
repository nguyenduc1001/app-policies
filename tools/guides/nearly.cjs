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
          id: 'station', title: 'Station alarm', img: 'station',
          body: ['The **Station** tab wakes you before your stop, even with the screen off.'],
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
          body: ['At the top of the **Sharing** tab you can pause sharing with every group for 15 minutes up to “until I turn it back on”. While paused, people see that you paused.', 'Set a **Status** (driving, at work, sleeping…) so the group knows without asking.'],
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
          id: 'updates', title: 'Location updates and battery', img: 'updates',
          body: ['Choose how often your location is updated: **Live**, **Balanced**, **Battery saver** or **Ultra saver**.', 'Turn on **Share while the app is closed** so arrivals and departures work in the background. The phone asks for location access “Allow all the time”.'],
          tips: ['**Sharing → Security → App lock**: ask for your fingerprint, face or screen lock when Nearly-Đ opens. Sharing, station alarms and SOS keep working while it is locked.', 'To delete your account and all its data: **Sharing → Account → Delete account**.'],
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
          id: 'station', title: 'Báo thức xuống ga', img: 'station',
          body: ['Tab **Báo ga** đánh thức bạn trước ga cần xuống, kể cả khi đang tắt màn hình.'],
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
          body: ['Ở đầu tab **Chia sẻ**, bạn có thể tạm dừng chia sẻ với mọi nhóm từ 15 phút đến “đến khi tôi bật lại”. Khi tạm dừng, mọi người thấy là bạn đang tạm dừng.', 'Đặt **Trạng thái** (đang lái xe, đang làm, đang ngủ…) để nhóm biết mà không cần hỏi.'],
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
          id: 'updates', title: 'Cập nhật vị trí và pin', img: 'updates',
          body: ['Chọn mức cập nhật vị trí: **Trực tiếp**, **Cân bằng**, **Tiết kiệm pin** hoặc **Siêu tiết kiệm**.', 'Bật **Chia sẻ cả khi đóng app** để báo đến/rời chạy cả khi app đóng. Điện thoại sẽ hỏi quyền vị trí “Luôn cho phép”.'],
          tips: ['**Chia sẻ → Bảo mật → Khóa ứng dụng**: yêu cầu vân tay, khuôn mặt hoặc mã khóa màn hình khi mở Nearly-Đ. Chia sẻ vị trí, báo ga và SOS vẫn chạy khi khóa.', 'Xóa tài khoản và toàn bộ dữ liệu: **Chia sẻ → Tài khoản → Xoá tài khoản**.'],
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
          id: 'station', title: '駅アラーム', img: 'station',
          body: ['「**駅アラーム**」タブは、画面が消えていても、降りる駅の前に知らせます。'],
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
          body: ['「**共有**」タブの上部で、すべてのグループとの共有を 15 分から「自分でオンにするまで」一時停止できます。一時停止中であることはメンバーに表示されます。', '「**ステータス**」(運転中、仕事中、睡眠中など) を設定すると、聞かれなくても伝わります。'],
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
          id: 'updates', title: '位置情報の更新と電池', img: 'updates',
          body: ['位置を更新する頻度を「**リアルタイム**」「**バランス**」「**省電力**」「**超省電力**」から選びます。', '「**アプリを閉じても共有**」をオンにすると、アプリを閉じていても到着・出発をお知らせできます。位置情報の「常に許可」が必要です。'],
          tips: ['「**共有 → セキュリティ → アプリのロック**」をオンにすると、Nearly-Đ を開くときに指紋・顔認証・画面ロックを求めます。ロック中も位置情報の共有・駅アラーム・SOS は動きます。', 'アカウントとすべてのデータを削除するには「**共有 → アカウント → アカウントを削除**」。'],
        },
      ],
    },
  },
};
