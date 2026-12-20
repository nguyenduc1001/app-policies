// お薬手帳 PHR — 使い方ガイドの内容。画像: store-shots/guide-raw/phr/<lang>/<img>.png (okusuri-phr.com のサンプルデータ)
module.exports = {
  "name": "お薬手帳 PHR",
  "icon": "D:/Codes/app-policies/apps/img/phr.png",
  "accent": "#16a34a",
  "accentDark": "#4ade80",
  "soft": "#dcfce7",
  "terms": true,
  "text": {
    "en": {
      "intro": "お薬手帳 PHR keeps the medicines from every clinic and pharmacy in one notebook, together with your appointments, test results, vaccinations and allergies. No account is needed: your records stay on your device. This guide walks through each screen.",
      "sections": [
        {
          "id": "start",
          "title": "Getting started",
          "img": "home",
          "body": [
            "Open the app (iPhone app or the web version at okusuri-phr.com), enter your name or a nickname and tap **Get started**. To look around first, tap **Try with sample data**.",
            "**Home** greets you and shows today’s medicines, upcoming visits and anything that needs your attention. The buttons just below open **Show at the pharmacy**, **Scan prescription**, **Interactions**, **Appointments** and **Emergency info** in one tap."
          ],
          "steps": [
            "Tap **Taken** next to a dose when you take it.",
            "The chart at the bottom shows how many doses you took in the last 7 days.",
            "The menu at the bottom switches between **Home**, **Medications**, **Timeline** and **Health**. The button in the middle, **Menu**, opens every other feature, with a search box.",
            "Want other buttons at the bottom? Open **Menu** and tap **Change what is in the dock**."
          ],
          "tips": [
            "Tap the round photo at the top right for your basic info, My page, Settings and to switch to a family member. The bell shows your notifications.",
            "On every screen except Home, **‹** at the top left takes you back."
          ]
        },
        {
          "id": "companion",
          "title": "Your companion",
          "img": "companion",
          "badge": "NEW",
          "body": [
            "A companion watches over your day. From the records on your phone it says the most useful thing right now: a dose that is due, tomorrow’s appointment, an interaction to ask about, or an umbrella when rain is coming."
          ],
          "steps": [
            "On **Home** the companion greets you in the card at the top. On the other screens it floats at the edge: tap it to open the bubble.",
            "Use the arrows in the bubble for the next or previous message. The number shows how many are waiting, and **All notifications** opens the full list.",
            "**Switch** changes to another companion: Yui, Kenji, Aoi or Haru. **Hide for 1 hour** gives you a free screen for a while.",
            "To turn it off, choose **Off** in **Settings → Companion**."
          ],
          "tips": [
            "What it says is decided on your device from your own records; nothing is sent."
          ]
        },
        {
          "id": "weather",
          "title": "Weather and umbrella reminder",
          "img": "weather",
          "badge": "NEW",
          "body": [
            "Choose a place and the app shows the weather and temperature at the top, so you can see at a glance what a visit to the clinic will be like. Your companion reminds you to take an umbrella when rain is coming."
          ],
          "steps": [
            "Open **Settings → Weather**.",
            "Search for your town under **Choose a place**, or use **Current location**.",
            "Tap the weather at the top of the screen to see more."
          ],
          "tips": [
            "Only the place is sent to the forecast service (your current location is rounded to about 10 km). Choose **Off** to stop."
          ]
        },
        {
          "id": "applock",
          "title": "App lock (Face ID / fingerprint)",
          "img": "applock",
          "body": [
            "Your medicines and health records are private. With **App lock** on, the app asks for **Face ID, Touch ID or your fingerprint** (or the device passcode / PIN) every time it opens, and again when you come back after more than 30 seconds in another app."
          ],
          "steps": [
            "Open **Settings → Security & backup → App lock** and turn on the switch.",
            "Confirm with your face or fingerprint. From then on the app opens only for you.",
            "To turn it off, switch it off and confirm again."
          ],
          "tips": [
            "It also works in the web version and the installed web app: Windows Hello, Touch ID on a Mac, or the fingerprint / screen lock of your phone (the page must be opened with https://).",
            "Face and fingerprint are checked by your device; the app never receives them."
          ]
        },
        {
          "id": "medicines",
          "title": "Adding medicines",
          "img": "okusuri",
          "body": [
            "Open the **Medications** tab. Medicines you are taking now are listed first, with every prescription below, grouped by clinic and pharmacy."
          ],
          "steps": [
            "**Scan**: photograph a prescription, drug information sheet or label (see the next section).",
            "**Enter**: type the name, dose, how to take it and the number of days.",
            "**OTC**: record medicines you bought without a prescription.",
            "**View records**: jump to the list of past prescriptions."
          ],
          "tips": [
            "At the pharmacy, tap **Show at the pharmacy (current medicines)** at the top and show the screen. **Print or share your medicine list** makes a paper or PDF copy.",
            "The app estimates which medicines you are still taking from the number of days prescribed."
          ]
        },
        {
          "id": "scan",
          "title": "Scanning a prescription",
          "img": "scan",
          "body": [
            "Most Japanese pharmacies print a QR code (JAHIS) on the drug information sheet. Scanning it records every medicine exactly.",
            "No QR code is needed either: photograph a **prescription, notebook sticker, medicine sheet or medicine bag** and every medicine written on it is filled in at once."
          ],
          "steps": [
            "Tap **Scan QR code** and point the camera at the code, or pick a photo.",
            "No QR code? Use **Read a medicine sticker**: the text is read on your device to fill in the name, dose, directions and days of all the medicines.",
            "Each name is checked against the official list of prescription drugs. A name that is not in the list is marked, with suggestions you can tap.",
            "Compare each medicine with the photo, correct anything that is wrong, then save."
          ],
          "tips": [
            "Use a bright place, hold the paper flat and fill the screen with it. Photograph one sheet at a time, even when it lists several medicines."
          ],
          "badge": "NEW"
        },
        {
          "id": "otc",
          "title": "Photograph an OTC medicine box",
          "img": "otc",
          "body": [
            "When you record a medicine you bought at a drugstore (**Medications → OTC**), take a photo of the box: the app reads the **product name, maker and category** (e.g. 第1類医薬品) and fills them in."
          ],
          "steps": [
            "Tap **Camera** (or **From a photo**) under “Read from a photo of the box”.",
            "Check the name and maker. If the name is wrong, pick one of the other suggestions or edit it.",
            "Choose the purchase date and save. The box photo is shown in the list."
          ],
          "tips": [
            "Fill the screen with the front of the box, with the product name large and straight. The text is read on your device; nothing is uploaded."
          ]
        },
        {
          "id": "photos",
          "title": "Photos kept with your records",
          "img": "photos",
          "body": [
            "The photo you used for scanning (prescription, drug information sheet, medicine sticker, the photo of a QR code, an OTC box) is saved with that record, so you can check the original later."
          ],
          "steps": [
            "Open a prescription (**Medications → Edit**) and look at **Prescription photos**.",
            "Add more with **Photograph the prescription / sheet** or **From a photo**; tap ✕ to remove one.",
            "Tap a photo in the list to see it large."
          ],
          "tips": [
            "Photos are stored on your device and are included in backups and in iCloud / Google Drive sync (encrypted)."
          ]
        },
        {
          "id": "reminders",
          "title": "Dose reminders",
          "img": "notifications",
          "body": [
            "Reminders are made from the directions, such as “after breakfast”. Times can be changed for each medicine."
          ],
          "steps": [
            "Allow notifications when the app asks.",
            "When a reminder comes, tap **Taken**. Missed doses appear in **Notifications**.",
            "For medicines taken only when needed (頓服), a timer reminds you when the next dose is allowed."
          ]
        },
        {
          "id": "widget",
          "title": "Home screen widgets (iPhone and iPad)",
          "img": "widget",
          "badge": "NEW",
          "wide": true,
          "highlight": true,
          "body": [
            "See your next dose without opening the app. When it is time, tap **Took it** on the widget and the dose is recorded."
          ],
          "steps": [
            "Touch and hold an empty part of the Home Screen, tap **Edit** (or **+**) and add a widget.",
            "Search for お薬手帳 PHR and choose the small size (next dose) or the medium size (your companion’s message, latest blood pressure and weight, next appointment).",
            "On the Lock Screen, touch and hold, tap **Customize** and add the small widget to see the next dose there."
          ],
          "tips": [
            "The **Took it** button needs iOS 17 or later. On earlier versions, tap the widget to open the app.",
            "Anyone who can see your screen can read the widget, also when App lock is on. Remove it if you prefer to keep your medicines private."
          ]
        },
        {
          "id": "interactions",
          "title": "Interaction check",
          "img": "interactions",
          "body": [
            "For about 50 common ingredients, the app points out duplicate ingredients, medicines of the same group, known interactions and past allergies.",
            "You can also check an over-the-counter medicine before you buy it."
          ],
          "tips": [
            "This is for reference only and does not cover every combination. Ask your doctor or pharmacist before changing how you take a medicine."
          ]
        },
        {
          "id": "timeline",
          "title": "Timeline and medical records",
          "img": "timeline",
          "body": [
            "The **Timeline** tab shows visits, illnesses, prescriptions, medicine changes, health notes, health checkups, test results and vaccinations, newest first and grouped by year. The year heading stays at the top while you scroll."
          ],
          "steps": [
            "Add a record straight away with the five buttons at the top: **Visits & illness**, **Health notes**, **Health checkup**, **Test results** and **Vaccinations**.",
            "Filter by kind: **All**, **Visits & illness**, **Medicines**, **Tests**, **Vaccinations**, **Health notes**, **Health checkup**.",
            "Tap a record to open it in **Medical records** and edit it. The trash icon deletes it (you can restore it from the Trash)."
          ],
          "tips": [
            "Health notes are a quick way to write down how you feel and your symptoms on a given day. Showing them to your doctor makes it easier to explain how things have changed."
          ]
        },
        {
          "id": "health",
          "title": "Health records",
          "img": "vitals",
          "body": [
            "The **Health** tab keeps steps, weight, blood pressure, blood sugar, HbA1c and more."
          ],
          "tips": [
            "**Import from devices** brings in readings from a blood pressure monitor, scale, thermometer or heart rate monitor through Bluetooth, or from a CSV file exported by the device’s app."
          ],
          "steps": [
            "Tap **+** at the right of a card to record the current value.",
            "Tap the name of an item to see its chart and detailed history.",
            "**Choose items to show** keeps only the items you use."
          ]
        },
        {
          "id": "mypage",
          "title": "My page",
          "img": "profile",
          "body": [
            "**My page** shows your photo, name, age and blood type, with buttons for the rest of the app."
          ],
          "steps": [
            "Open **Emergency medical info**, **Family**, **Medical records**, **Health notes**, **Medical costs**, **Maternal & child handbook**, **Subsidy card**, **Appointments**, **Dashboard**, **Devices**, **Settings** and **Trash**.",
            "Use **Edit** on **Basic info** and **Medical info** to enter your date of birth, allergies, conditions, insurance and more."
          ]
        },
        {
          "id": "appointments",
          "title": "Appointments",
          "img": "appointments",
          "body": [
            "Under **My page → Appointments**, add visits to the clinic and days to collect medicine. You get a reminder the day before."
          ],
          "steps": [
            "Tap **Add appointment**, choose the date, time and clinic.",
            "After the visit, tap **Mark done** to move it to the timeline."
          ]
        },
        {
          "id": "emergency",
          "title": "Emergency medical info",
          "img": "emergency",
          "body": [
            "Blood type, allergies, past adverse reactions, conditions, current medicines and emergency contacts on one screen, to show to paramedics or a doctor."
          ],
          "tips": [
            "Fill this in now, while you are well, for yourself and each family member."
          ]
        },
        {
          "id": "family",
          "title": "Family",
          "img": "family",
          "body": [
            "Each family member has their own notebook, health records and reminders. Tap the round photo at the top right to switch to a family member."
          ],
          "steps": [
            "Open **My page → Family**.",
            "Enter a name, choose the relationship and tap **Add and switch**.",
            "Tap a round photo to set a face photo."
          ]
        },
        {
          "id": "boshi",
          "title": "Maternal & child handbook",
          "img": "boshi",
          "body": [
            "Children who have not yet started school, and anyone who is pregnant, get a **Maternal & child handbook** (母子手帳) under **My page → Maternal & child handbook**. Keep the important parts of the paper handbook on your phone as well."
          ],
          "steps": [
            "**Child**: current age in months, **Birth record** (weeks, weight, length, head and chest size, type of delivery), the timing and results of **Infant checkups**, growth charts and the vaccination schedule.",
            "**Pregnancy**: the week of pregnancy from the due date, and a record of **Prenatal checkups**.",
            "Switch between twins or siblings with the buttons at the top."
          ],
          "tips": [
            "Checkup timings are a guide. Also check the information from your city or town."
          ]
        },
        {
          "id": "aids",
          "title": "Medical subsidy cards",
          "img": "aids",
          "body": [
            "Keep the numbers, validity and photos of **medical subsidy cards** (医療証・受給者証) for children’s medical costs, single parents, severe disabilities, designated intractable diseases and more, under **My page → Subsidy card**."
          ],
          "steps": [
            "Tap **Add a card** and enter the type, municipality, payer number (公費負担者番号), recipient number (受給者番号), the amount you pay at the counter and the validity period.",
            "You can also keep photos of the front and back of the card.",
            "Cards within their validity period are marked **Valid**."
          ],
          "tips": [
            "At the clinic, show the real card at the counter together with your health insurance card (My Number card)."
          ]
        },
        {
          "id": "expenses",
          "title": "Medical expenses",
          "img": "expenses",
          "body": [
            "Record what you paid at clinics and pharmacies. The yearly total helps with Japan’s medical expense deduction (医療費控除), and you can export a CSV in the format of the tax office’s statement."
          ]
        },
        {
          "id": "settings",
          "title": "Settings, backup and sync",
          "img": "settings",
          "body": [
            "Open **Settings** from My page (or from the round photo at the top right). It is grouped into **Language & region**, **Appearance**, **Home & health items**, **Notifications & widgets**, **Security & backup** and **About this app**.",
            "You can change the display language (日本語, English, Tiếng Việt), the **date format**, text size, light or dark mode and the app colour.",
            "You can also choose the shape of the **Bottom menu** (**Floating** or **Along the edge**). Looking for something? Type it in **Search settings** at the top."
          ],
          "steps": [
            "**Backup**: export a file and keep it somewhere safe (cloud storage or a computer). If sync is on, the app first brings in the records from iCloud / Google Drive, so the file always contains everything. Restore it on a new phone.",
            "**Sync**: turn on iCloud or Google Drive sync with a password to use the same records on your phone, tablet and computer. The data is encrypted with that password."
          ],
          "tips": [
            "Sync never overwrites the cloud: it always adds the records already there before saving. Restoring only adds records; nothing on the device is removed.",
            "Use the same sync password on every device. If you forget it, set a new one: the old cloud file is kept, not deleted.",
            "To remove your synced records from iCloud or Google Drive, use **Delete all cloud data**. The records on this device stay.",
            "Finished trying the sample data? **Remove sample data** takes out only the samples; your own records stay."
          ]
        },
        {
          "id": "trash",
          "title": "Trash: restore deleted records",
          "img": "trash",
          "body": [
            "Deleted records and family members are not erased right away: they go to the **Trash**. Records deleted on your other synced devices also land here, so nothing disappears without you knowing."
          ],
          "steps": [
            "Open **My page → Trash** (or Settings → Security & backup).",
            "Use the names at the top to show one family member’s items.",
            "**Restore** puts the record (or the person with all their records and photos) back.",
            "**Delete permanently** erases it and its photos on every synced device. **Empty the trash** does this for everything."
          ],
          "tips": [
            "Items in the trash for more than one year are deleted automatically."
          ]
        },
        {
          "id": "install",
          "title": "Using the web version",
          "img": "install",
          "body": [
            "In a web browser on a computer, tablet or phone, open okusuri-phr.com and add it to your home screen to use it like an app, also offline."
          ],
          "tips": [
            "On iPhone, use the App Store app. In Safari, data of a website that is not opened for a while can be erased; adding it to the Home Screen prevents this."
          ]
        },
        {
          "id": "desktop",
          "title": "App on a Windows or Mac computer",
          "img": "desktop",
          "wide": true,
          "body": [
            "On a computer, open okusuri-phr.com in **Chrome or Edge** and install it: click the install icon at the right of the address bar, or **Settings → Use as an app → Install the app**. It opens in its own window from the Start menu, taskbar or Dock, also offline."
          ],
          "steps": [
            "The window has no browser bar: the app reaches the top edge, and the **← back** button sits at the top left, next to the window buttons.",
            "At the top of the left menu are your name and the buttons **Show at the pharmacy**, **Scan prescription**, **Interactions**, **Appointments** and **Emergency info**, with the pages below. The notification bell is at the top right.",
            "Drag the top of the window (the header) to move it. On a narrow window the screen switches to the phone layout.",
            "The left menu can be narrowed with **Collapse menu** at its bottom; **↑ Top** jumps back to the top of long pages."
          ],
          "tips": [
            "Use App lock with Windows Hello (face, fingerprint or PIN) so nobody else at the computer can open your records."
          ]
        },
        {
          "id": "android",
          "title": "Android phones",
          "os": "android",
          "body": [
            "On Android, open okusuri-phr.com in **Chrome** and tap **Install app** (or menu ⋮ → **Add to Home screen**). The app opens full screen from its icon and works offline."
          ],
          "steps": [
            "Turn on **App lock** to unlock with your fingerprint or face (screen lock of the phone).",
            "Dose reminders appear as notifications while the app is open; keep it installed for reminders and offline use.",
            "Turn on **Google Drive** sync in Settings to use the same records on your computer and other devices."
          ],
          "tips": [
            "Back up regularly (Settings → Backup). Data of a web app stays in Chrome: clearing Chrome’s site data also erases the records."
          ]
        }
      ]
    },
    "vi": {
      "intro": "PHR: Sổ tay thuốc gom thuốc từ mọi bệnh viện, nhà thuốc vào một sổ, cùng lịch khám, kết quả xét nghiệm, tiêm chủng và dị ứng. Không cần đăng nhập: dữ liệu nằm trên máy của bạn. Hướng dẫn này đi qua từng màn hình.",
      "sections": [
        {
          "id": "start",
          "title": "Bắt đầu",
          "img": "home",
          "body": [
            "Mở app (app iPhone hoặc bản web okusuri-phr.com), nhập tên hoặc biệt danh rồi bấm **Bắt đầu**. Muốn xem thử trước thì bấm **Dùng thử với dữ liệu mẫu**.",
            "**Trang chủ** chào bạn và hiện thuốc hôm nay, lịch khám sắp tới và những việc cần chú ý. Các nút ngay bên dưới mở nhanh **Đưa nhà thuốc xem**, **Quét đơn thuốc**, **Tương tác thuốc**, **Lịch khám** và **Thông tin khẩn cấp**."
          ],
          "steps": [
            "Uống xong thì bấm **Đã uống** cạnh lần uống đó.",
            "Biểu đồ phía dưới cho biết bạn đã uống được bao nhiêu trong 7 ngày qua.",
            "Thanh menu dưới cùng chuyển giữa **Trang chủ**, **Sổ thuốc**, **Lịch sử** và **Sức khỏe**. Nút **Menu** ở giữa mở mọi tính năng còn lại, có ô tìm kiếm.",
            "Muốn đặt nút khác ở thanh dưới: mở **Menu** rồi bấm **Đổi các mục ở thanh dưới**."
          ],
          "tips": [
            "Chạm vào ảnh tròn ở góc trên bên phải để xem thông tin cơ bản, mở trang Cá nhân, Cài đặt và chuyển sang người khác trong gia đình. Biểu tượng chuông là thông báo.",
            "Ở mọi màn hình trừ Trang chủ, nút **‹** ở góc trên bên trái đưa bạn quay lại."
          ]
        },
        {
          "id": "companion",
          "title": "Bạn đồng hành",
          "img": "companion",
          "badge": "MỚI",
          "body": [
            "Nhân vật đồng hành để ý giúp bạn cả ngày. Dựa vào dữ liệu trên máy, nhân vật nói điều hữu ích nhất lúc đó: đến giờ uống thuốc, ngày mai có lịch khám, tương tác thuốc nên hỏi, hoặc trời sắp mưa thì nhớ mang ô."
          ],
          "steps": [
            "Ở **Trang chủ**, nhân vật chào bạn trong thẻ trên cùng. Ở các trang khác, nhân vật nổi ở mép màn hình: chạm vào để mở bong bóng.",
            "Bấm mũi tên trong bong bóng để xem câu tiếp hoặc câu trước. Con số cho biết còn bao nhiêu thông báo, **Tất cả thông báo** mở danh sách đầy đủ.",
            "**Đổi người** để chọn Yui, Kenji, Aoi hoặc Haru. **Ẩn 1 tiếng** khi cần màn hình trống.",
            "Muốn tắt hẳn: **Cài đặt → Bạn đồng hành**, chọn **Không dùng**."
          ],
          "tips": [
            "Lời nhắn được chọn ngay trên máy từ dữ liệu của bạn, không gửi đi đâu."
          ]
        },
        {
          "id": "weather",
          "title": "Thời tiết và nhắc mang ô",
          "img": "weather",
          "badge": "MỚI",
          "body": [
            "Chọn một địa điểm, app sẽ hiện thời tiết và nhiệt độ ở đầu trang, nhìn là biết hôm nay đi khám có mưa hay không. Trời sắp mưa thì nhân vật đồng hành nhắc bạn mang ô."
          ],
          "steps": [
            "Mở **Cài đặt → Thời tiết**.",
            "Tìm thành phố ở **Chọn địa điểm**, hoặc dùng **Vị trí hiện tại**.",
            "Chạm vào thời tiết ở đầu trang để xem thêm."
          ],
          "tips": [
            "Chỉ địa điểm được gửi tới dịch vụ dự báo (vị trí hiện tại được làm tròn khoảng 10 km). Chọn **Không dùng** để tắt."
          ]
        },
        {
          "id": "applock",
          "title": "Khóa ứng dụng (Face ID / vân tay)",
          "img": "applock",
          "body": [
            "Thuốc và hồ sơ sức khỏe là thông tin riêng tư. Khi bật **Khóa ứng dụng**, mỗi lần mở app sẽ yêu cầu **Face ID, Touch ID hoặc vân tay** (hoặc mật mã / PIN của máy), và yêu cầu lại khi bạn quay về sau hơn 30 giây dùng app khác."
          ],
          "steps": [
            "Mở **Cài đặt → Bảo mật & sao lưu → Khóa ứng dụng** và bật công tắc.",
            "Xác nhận bằng khuôn mặt hoặc vân tay. Từ đó app chỉ mở cho chính bạn.",
            "Muốn tắt thì gạt công tắc và xác nhận lại."
          ],
          "tips": [
            "Dùng được cả trên bản web và web app đã cài: Windows Hello, Touch ID trên Mac, hoặc vân tay / khóa màn hình của điện thoại (trang phải mở bằng https://).",
            "Khuôn mặt và vân tay do thiết bị kiểm tra; app không nhận được dữ liệu đó."
          ]
        },
        {
          "id": "medicines",
          "title": "Thêm thuốc",
          "img": "okusuri",
          "body": [
            "Mở tab **Sổ thuốc**. Thuốc đang dùng hiện trước, bên dưới là mọi đơn thuốc, chia theo bệnh viện và nhà thuốc."
          ],
          "steps": [
            "**Chụp ảnh**: chụp đơn thuốc, tờ hướng dẫn hoặc tem thuốc (xem mục sau).",
            "**Nhập tay**: gõ tên, liều, cách dùng và số ngày.",
            "**Thuốc không kê đơn**: ghi thuốc bạn tự mua.",
            "**Xem sổ thuốc**: chuyển xuống danh sách các đơn thuốc đã có."
          ],
          "tips": [
            "Ở nhà thuốc, bấm **Đưa nhà thuốc xem (thuốc đang dùng)** trên cùng rồi đưa màn hình cho dược sĩ. **In hoặc chia sẻ danh sách thuốc** để có bản giấy hoặc PDF.",
            "App ước tính thuốc nào bạn còn đang dùng dựa theo số ngày được kê."
          ]
        },
        {
          "id": "scan",
          "title": "Quét đơn thuốc",
          "img": "scan",
          "body": [
            "Phần lớn nhà thuốc ở Nhật in mã QR (JAHIS) trên tờ hướng dẫn thuốc. Quét mã này thì mọi thuốc được lưu chính xác.",
            "Không có mã QR cũng được: chụp **đơn thuốc, tem dán sổ thuốc, tờ hướng dẫn hoặc túi thuốc**, app sẽ điền một lần tất cả các thuốc ghi trên đó."
          ],
          "steps": [
            "Bấm **Quét mã QR** rồi đưa camera vào mã, hoặc chọn ảnh có sẵn.",
            "Không có mã QR: dùng **Đọc tem thuốc**. Chữ được đọc ngay trên máy để điền tên, liều, cách dùng và số ngày của tất cả các thuốc.",
            "Từng tên thuốc được đối chiếu với danh mục thuốc kê đơn chính thức. Tên không có trong danh mục sẽ được đánh dấu, kèm gợi ý để bạn chạm chọn.",
            "So từng thuốc với ảnh, sửa chỗ sai rồi lưu."
          ],
          "tips": [
            "Chụp ở chỗ sáng, để giấy phẳng và đầy khung hình. Mỗi lần chụp một tờ, dù tờ đó có nhiều thuốc."
          ],
          "badge": "MỚI"
        },
        {
          "id": "otc",
          "title": "Chụp hộp thuốc không kê đơn",
          "img": "otc",
          "body": [
            "Khi ghi thuốc mua ở hiệu thuốc (**Sổ thuốc → Thuốc không kê đơn**), hãy chụp hộp thuốc: app đọc **tên sản phẩm, hãng sản xuất và phân loại** (ví dụ 第1類医薬品) rồi tự điền."
          ],
          "steps": [
            "Bấm **Camera** (hoặc **Từ ảnh**) ở mục “Đọc từ ảnh hộp thuốc”.",
            "Kiểm tra tên và hãng. Nếu tên sai, chọn gợi ý khác hoặc sửa trực tiếp.",
            "Chọn ngày mua rồi lưu. Ảnh hộp thuốc hiện trong danh sách."
          ],
          "tips": [
            "Chụp mặt trước hộp đầy màn hình, tên sản phẩm to và thẳng. Chữ được đọc ngay trên máy, không gửi đi đâu."
          ]
        },
        {
          "id": "photos",
          "title": "Ảnh lưu kèm hồ sơ",
          "img": "photos",
          "body": [
            "Ảnh dùng để quét (đơn thuốc, tờ hướng dẫn, nhãn thuốc, ảnh mã QR, hộp thuốc không kê đơn) được lưu kèm hồ sơ đó, để sau này xem lại bản gốc."
          ],
          "steps": [
            "Mở một đơn thuốc (**Sổ thuốc → Sửa**) và xem mục **Ảnh đơn thuốc**.",
            "Thêm ảnh bằng **Chụp đơn thuốc / tờ hướng dẫn** hoặc **Từ ảnh**; bấm ✕ để bỏ ảnh.",
            "Bấm vào ảnh trong danh sách để xem lớn."
          ],
          "tips": [
            "Ảnh được lưu trên máy, có trong bản sao lưu và đồng bộ iCloud / Google Drive (đã mã hóa)."
          ]
        },
        {
          "id": "reminders",
          "title": "Nhắc uống thuốc",
          "img": "notifications",
          "body": [
            "Lời nhắc được tạo từ cách dùng, ví dụ “sau bữa sáng”. Có thể đổi giờ cho từng thuốc."
          ],
          "steps": [
            "Cho phép thông báo khi app hỏi.",
            "Khi có nhắc, bấm **Đã uống**. Lần quên uống hiện trong **Thông báo**.",
            "Với thuốc uống khi cần (頓服), app hẹn giờ báo khi được uống lần tiếp theo."
          ]
        },
        {
          "id": "widget",
          "title": "Widget ở màn hình chính (iPhone và iPad)",
          "img": "widget",
          "badge": "MỚI",
          "wide": true,
          "highlight": true,
          "body": [
            "Xem lần uống thuốc tiếp theo mà không cần mở app. Đến giờ, bấm **Đã uống** ngay trên widget là được ghi lại."
          ],
          "steps": [
            "Nhấn giữ chỗ trống trên màn hình chính, bấm **Sửa** (hoặc **+**) rồi thêm widget.",
            "Tìm お薬手帳 PHR và chọn cỡ nhỏ (thuốc tiếp theo) hoặc cỡ vừa (thêm lời nhắn của nhân vật, huyết áp, cân nặng mới nhất và lịch khám sắp tới).",
            "Ở màn hình khóa: nhấn giữ, bấm **Tùy chỉnh** rồi thêm widget nhỏ để xem lần uống tiếp theo."
          ],
          "tips": [
            "Nút **Đã uống** cần iOS 17 trở lên. Ở bản cũ hơn, chạm vào widget để mở app.",
            "Ai nhìn thấy màn hình cũng đọc được widget, kể cả khi đã bật Khóa ứng dụng. Nếu muốn giữ kín, hãy gỡ widget."
          ]
        },
        {
          "id": "interactions",
          "title": "Kiểm tra tương tác",
          "img": "interactions",
          "body": [
            "Với khoảng 50 hoạt chất thường gặp, app chỉ ra trùng hoạt chất, trùng nhóm thuốc, tương tác đã biết và tiền sử dị ứng.",
            "Bạn cũng kiểm tra được thuốc không kê đơn trước khi mua."
          ],
          "tips": [
            "Chỉ để tham khảo, không bao quát mọi trường hợp. Hãy hỏi bác sĩ, dược sĩ trước khi thay đổi cách dùng thuốc."
          ]
        },
        {
          "id": "timeline",
          "title": "Lịch sử và hồ sơ y tế",
          "img": "timeline",
          "body": [
            "Tab **Lịch sử** hiện lần khám, bệnh, đơn thuốc, thay đổi thuốc, ghi chú sức khoẻ, khám sức khỏe, kết quả xét nghiệm và tiêm chủng, mới nhất trước và chia theo năm. Dòng tiêu đề năm luôn nằm trên cùng khi cuộn."
          ],
          "steps": [
            "Thêm hồ sơ ngay bằng 5 nút trên cùng: **Khám & bệnh**, **Ghi chú sức khoẻ**, **Khám sức khỏe**, **Kết quả xét nghiệm** và **Tiêm chủng**.",
            "Lọc theo loại: **Tất cả**, **Khám & bệnh**, **Thuốc**, **Xét nghiệm**, **Tiêm chủng**, **Ghi chú sức khoẻ**, **Khám sức khỏe**.",
            "Chạm vào một hồ sơ để mở trong **Hồ sơ y tế** và sửa. Biểu tượng thùng rác để xóa (khôi phục được từ Thùng rác)."
          ],
          "tips": [
            "Ghi chú sức khoẻ giúp ghi nhanh tình trạng và triệu chứng trong ngày. Đưa cho bác sĩ xem khi đi khám để kể diễn biến dễ hơn."
          ]
        },
        {
          "id": "health",
          "title": "Chỉ số sức khỏe",
          "img": "vitals",
          "body": [
            "Tab **Sức khỏe** lưu số bước, cân nặng, huyết áp, đường huyết, HbA1c và nhiều chỉ số khác."
          ],
          "tips": [
            "**Nhập từ thiết bị đo** lấy số đo từ máy đo huyết áp, cân, nhiệt kế, máy đo nhịp tim qua Bluetooth, hoặc từ file CSV do app của thiết bị xuất ra."
          ],
          "steps": [
            "Bấm **+** ở bên phải mỗi thẻ để ghi ngay giá trị hiện tại.",
            "Chạm vào tên chỉ số để xem biểu đồ và lịch sử chi tiết.",
            "**Chọn chỉ số hiển thị** để chỉ giữ những mục bạn dùng."
          ]
        },
        {
          "id": "mypage",
          "title": "Trang Cá nhân",
          "img": "profile",
          "body": [
            "Trang **Cá nhân** hiện ảnh, tên, tuổi, nhóm máu của bạn, kèm các nút mở những phần còn lại của app."
          ],
          "steps": [
            "Mở **Thông tin y tế khẩn cấp**, **Gia đình**, **Hồ sơ y tế**, **Ghi chú sức khoẻ**, **Chi phí y tế**, **Sổ mẹ và bé**, **Thẻ trợ cấp**, **Lịch khám**, **Bảng tổng quan**, **Thiết bị đo**, **Cài đặt** và **Thùng rác**.",
            "Bấm **Sửa** ở **Thông tin cơ bản** và **Thông tin y tế** để nhập ngày sinh, dị ứng, bệnh nền, bảo hiểm…"
          ]
        },
        {
          "id": "appointments",
          "title": "Lịch khám",
          "img": "appointments",
          "body": [
            "Trong **Cá nhân → Lịch khám**, thêm lịch đi khám và ngày lấy thuốc. App nhắc trước một ngày."
          ],
          "steps": [
            "Bấm **Thêm lịch hẹn**, chọn ngày, giờ và nơi khám.",
            "Khám xong, bấm **Đánh dấu đã xong** để chuyển vào Lịch sử."
          ]
        },
        {
          "id": "emergency",
          "title": "Thông tin y tế khẩn cấp",
          "img": "emergency",
          "body": [
            "Nhóm máu, dị ứng, tiền sử dị ứng thuốc, bệnh nền, thuốc đang dùng và người liên hệ khẩn cấp trên một màn hình, để đưa cho nhân viên cấp cứu hoặc bác sĩ."
          ],
          "tips": [
            "Hãy điền ngay khi còn khỏe, cho bạn và từng người trong nhà."
          ]
        },
        {
          "id": "family",
          "title": "Gia đình",
          "img": "family",
          "body": [
            "Mỗi người trong nhà có sổ thuốc, hồ sơ sức khỏe và lời nhắc riêng. Chạm vào ảnh tròn ở góc trên bên phải để chuyển sang người khác."
          ],
          "steps": [
            "Mở **Cá nhân → Gia đình**.",
            "Nhập tên, chọn quan hệ rồi bấm **Thêm và chuyển sang**.",
            "Chạm vào ảnh tròn để đặt ảnh chân dung."
          ]
        },
        {
          "id": "boshi",
          "title": "Sổ mẹ và bé",
          "img": "boshi",
          "body": [
            "Trẻ chưa vào tiểu học và người đang mang thai có **Sổ mẹ và bé** (母子手帳) trong **Cá nhân → Sổ mẹ và bé**. Lưu những phần quan trọng của sổ giấy ngay trên điện thoại."
          ],
          "steps": [
            "**Con**: tuổi tính theo tháng, **Thông tin khi sinh** (tuần thai, cân nặng, chiều dài, vòng đầu, vòng ngực, cách sinh), lịch và kết quả **Khám sức khỏe trẻ nhỏ**, biểu đồ tăng trưởng, lịch tiêm chủng.",
            "**Thai kỳ**: tính tuần thai từ ngày dự sinh và ghi lại các lần **Khám thai**.",
            "Chuyển giữa sổ của các bé (cả sinh đôi) bằng nút trên cùng."
          ],
          "tips": [
            "Thời điểm khám chỉ là tham khảo. Hãy xem thêm hướng dẫn của phường, thành phố nơi bạn sống."
          ]
        },
        {
          "id": "aids",
          "title": "Thẻ trợ cấp y tế",
          "img": "aids",
          "body": [
            "Lưu số, thời hạn và ảnh của các **thẻ trợ cấp y tế** (医療証・受給者証): trợ cấp y tế trẻ em, gia đình đơn thân, khuyết tật nặng, bệnh hiểm nghèo được chỉ định… trong **Cá nhân → Thẻ trợ cấp**."
          ],
          "steps": [
            "Bấm **Thêm thẻ**, nhập loại thẻ, nơi cấp, số bên chi trả (公費負担者番号), số người nhận (受給者番号), số tiền tự trả ở quầy và thời hạn.",
            "Có thể lưu kèm ảnh mặt trước và mặt sau của thẻ.",
            "Thẻ còn trong thời hạn được đánh dấu **Còn hiệu lực**."
          ],
          "tips": [
            "Khi đi khám, hãy đưa thẻ thật cho quầy tiếp nhận cùng với thẻ bảo hiểm (thẻ My Number)."
          ]
        },
        {
          "id": "expenses",
          "title": "Chi phí y tế",
          "img": "expenses",
          "body": [
            "Ghi số tiền đã trả ở bệnh viện, nhà thuốc. Tổng theo năm giúp làm khấu trừ chi phí y tế (医療費控除), và có thể xuất file CSV theo mẫu bảng kê của cục thuế."
          ]
        },
        {
          "id": "settings",
          "title": "Cài đặt, sao lưu và đồng bộ",
          "img": "settings",
          "body": [
            "Mở **Cài đặt** từ trang Cá nhân (hoặc từ ảnh tròn ở góc trên bên phải). Các mục được chia thành **Ngôn ngữ & khu vực**, **Hiển thị**, **Trang chủ & chỉ số sức khỏe**, **Thông báo & tiện ích**, **Bảo mật & sao lưu** và **Về ứng dụng này**.",
            "Có thể đổi ngôn ngữ hiển thị (日本語, English, Tiếng Việt), **định dạng ngày**, cỡ chữ, giao diện sáng/tối và màu ứng dụng.",
            "Có thể chọn kiểu **Thanh menu dưới** (**Nổi** hoặc **Liền đáy**). Tìm nhanh một mục bằng ô **Tìm cài đặt** ở đầu trang."
          ],
          "steps": [
            "**Sao lưu**: xuất ra file và cất ở nơi an toàn (lưu trữ đám mây hoặc máy tính). Nếu đang bật đồng bộ, app sẽ lấy dữ liệu từ iCloud / Google Drive về trước, nên file luôn có đủ mọi dữ liệu. Khôi phục file đó trên máy mới.",
            "**Đồng bộ**: bật đồng bộ iCloud hoặc Google Drive với một mật khẩu để dùng chung dữ liệu trên điện thoại, máy tính bảng và máy tính. Dữ liệu được mã hóa bằng mật khẩu đó."
          ],
          "tips": [
            "Đồng bộ không bao giờ ghi đè đám mây: luôn gộp dữ liệu đang có trên đó trước khi lưu. Khôi phục chỉ thêm dữ liệu, không xóa gì trên máy.",
            "Dùng cùng một mật khẩu đồng bộ trên mọi máy. Nếu quên, hãy đặt mật khẩu mới: tệp cũ trên đám mây vẫn được giữ lại, không bị xóa.",
            "Muốn xóa dữ liệu đã đồng bộ khỏi iCloud hoặc Google Drive, dùng **Xóa toàn bộ dữ liệu trên đám mây**. Dữ liệu trên máy này vẫn còn.",
            "Dùng thử xong thì bấm **Xóa dữ liệu mẫu**: chỉ dữ liệu mẫu bị xóa, dữ liệu của bạn vẫn còn."
          ]
        },
        {
          "id": "trash",
          "title": "Thùng rác: khôi phục hồ sơ đã xóa",
          "img": "trash",
          "body": [
            "Hồ sơ và thành viên gia đình đã xóa không mất ngay mà được chuyển vào **Thùng rác**. Mục bị xóa trên các thiết bị đồng bộ khác cũng nằm ở đây, nên không có gì biến mất mà bạn không biết."
          ],
          "steps": [
            "Mở **Cá nhân → Thùng rác** (hoặc Cài đặt → Bảo mật & sao lưu).",
            "Chọn tên ở trên cùng để chỉ xem mục của một người.",
            "**Khôi phục** đưa hồ sơ (hoặc thành viên cùng toàn bộ hồ sơ và ảnh) trở lại.",
            "**Xóa vĩnh viễn** xóa hẳn cả ảnh trên mọi thiết bị đồng bộ. **Dọn sạch thùng rác** làm việc này cho tất cả."
          ],
          "tips": [
            "Mục nằm trong thùng rác quá 1 năm sẽ tự động bị xóa vĩnh viễn."
          ]
        },
        {
          "id": "install",
          "title": "Dùng bản web",
          "img": "install",
          "body": [
            "Trên trình duyệt của máy tính, máy tính bảng hay điện thoại, mở okusuri-phr.com rồi thêm vào màn hình chính để dùng như app, kể cả khi không có mạng."
          ],
          "tips": [
            "Trên iPhone, hãy dùng app trên App Store. Với Safari, dữ liệu của trang web lâu ngày không mở có thể bị xóa; thêm vào màn hình chính sẽ tránh được việc này."
          ]
        },
        {
          "id": "desktop",
          "title": "App trên máy tính Windows / Mac",
          "img": "desktop",
          "wide": true,
          "body": [
            "Trên máy tính, mở okusuri-phr.com bằng **Chrome hoặc Edge** rồi cài đặt: bấm biểu tượng cài đặt ở cuối thanh địa chỉ, hoặc **Cài đặt → Dùng như ứng dụng → Cài ứng dụng**. App mở trong cửa sổ riêng từ menu Start, thanh tác vụ hay Dock, kể cả khi không có mạng."
          ],
          "steps": [
            "Cửa sổ không có thanh trình duyệt: app tràn lên tận mép trên, nút **← quay lại** nằm ở góc trên bên trái, cùng hàng với các nút cửa sổ.",
            "Trên cùng của menu bên trái là tên bạn và các nút **Đưa nhà thuốc xem**, **Quét đơn thuốc**, **Tương tác thuốc**, **Lịch khám**, **Thông tin khẩn cấp**; bên dưới là các trang. Chuông thông báo ở góc trên bên phải.",
            "Kéo phần trên cùng (tiêu đề) để di chuyển cửa sổ. Khi thu hẹp cửa sổ, màn hình chuyển sang bố cục điện thoại.",
            "Menu bên trái thu gọn được bằng **Thu gọn menu** ở dưới cùng; **↑ Lên đầu** đưa về đầu những trang dài."
          ],
          "tips": [
            "Bật Khóa ứng dụng với Windows Hello (khuôn mặt, vân tay hoặc PIN) để người khác dùng chung máy không mở được hồ sơ của bạn."
          ]
        },
        {
          "id": "android",
          "title": "Điện thoại Android",
          "os": "android",
          "body": [
            "Trên Android, mở okusuri-phr.com bằng **Chrome** rồi bấm **Cài đặt ứng dụng** (hoặc menu ⋮ → **Thêm vào màn hình chính**). App mở toàn màn hình từ biểu tượng và dùng được khi không có mạng."
          ],
          "steps": [
            "Bật **Khóa ứng dụng** để mở bằng vân tay hoặc khuôn mặt (khóa màn hình của máy).",
            "Nhắc uống thuốc hiện thành thông báo khi app đang mở; hãy giữ app đã cài để dùng nhắc nhở và dùng offline.",
            "Bật đồng bộ **Google Drive** trong Cài đặt để dùng chung dữ liệu với máy tính và các thiết bị khác."
          ],
          "tips": [
            "Hãy sao lưu thường xuyên (Cài đặt → Sao lưu). Dữ liệu của web app nằm trong Chrome: xóa dữ liệu trang web của Chrome cũng xóa luôn hồ sơ."
          ]
        }
      ]
    },
    "ja": {
      "intro": "お薬手帳 PHR は、病院・薬局ごとに分かれたお薬を 1 冊にまとめ、通院の予定・検査結果・予防接種・アレルギーもいっしょに記録できるアプリです。ログインは不要で、記録は端末の中に保存されます。このページでは画面ごとの使い方をご紹介します。",
      "sections": [
        {
          "id": "start",
          "title": "はじめに",
          "img": "home",
          "body": [
            "アプリ (iPhone 版、または Web 版 okusuri-phr.com) を開き、お名前 (ニックネームでも可) を入れて「**はじめる**」を押します。先に試したいときは「**サンプルデータで試す**」を押してください。",
            "「**ホーム**」には、あいさつと今日のお薬・これからの予定・確認が必要なことが表示されます。すぐ下のボタンから「**薬局で見せる**」「**処方箋を読み取る**」「**飲み合わせ**」「**通院の予定**」「**緊急時の情報**」をすぐ開けます。"
          ],
          "steps": [
            "お薬を飲んだら、その回の「**飲んだ**」を押します。",
            "下のグラフで、この 7 日間に飲めた割合を確認できます。",
            "画面の下のメニューで「**ホーム**」「**お薬手帳**」「**経過**」「**健康記録**」を切り替えます。真ん中の「**メニュー**」で、ほかのすべての機能を開いたり探したりできます。",
            "下に置くボタンは、「**メニュー**」の「**ドックに置くものを変える**」で選べます。"
          ],
          "tips": [
            "右上の丸い写真を押すと、基本情報・マイページ・設定と、家族の記録への切り替えが出ます。ベルのアイコンはお知らせです。",
            "ホーム以外の画面では、左上の「**‹**」で前の画面に戻れます。"
          ]
        },
        {
          "id": "companion",
          "title": "見守る人",
          "img": "companion",
          "badge": "NEW",
          "body": [
            "「見守る人」が毎日をいっしょに見守ります。端末の中の記録から、飲む時間のお薬、明日の通院、確認したい飲み合わせ、雨の前の傘など、いま一番役に立つことを伝えます。"
          ],
          "steps": [
            "「**ホーム**」では、いちばん上のカードであいさつします。ほかの画面では端に浮かんでいます。押すと吹き出しが開きます。",
            "吹き出しの矢印で前後のひとことへ。数字は残っているお知らせの数で、「**すべての通知**」で一覧を開けます。",
            "「**交代**」で、ユイ・ケンジ・アオイ・ハルから選べます。画面を広く使いたいときは「**1 時間隠れる**」を押します。",
            "使わないときは「**設定 → 見守る人**」で「**出さない**」を選びます。"
          ],
          "tips": [
            "ひとことは端末の中の記録だけで決まります。どこにも送りません。"
          ]
        },
        {
          "id": "weather",
          "title": "天気と傘のお知らせ",
          "img": "weather",
          "badge": "NEW",
          "body": [
            "場所を決めると、画面の上に天気と気温が出ます。通院の日の天気もひと目でわかり、雨になりそうなときは見守る人が傘をお知らせします。"
          ],
          "steps": [
            "「**設定 → 天気**」を開きます。",
            "「**場所を選ぶ**」で町の名前を探すか、「**現在地**」を使います。",
            "画面の上の天気を押すと、くわしく見られます。"
          ],
          "tips": [
            "天気予報サービスに送るのは場所だけです (現在地は約 10 km に丸めます)。「**出さない**」でいつでも止められます。"
          ]
        },
        {
          "id": "applock",
          "title": "アプリのロック (Face ID・指紋)",
          "img": "applock",
          "body": [
            "お薬や健康の記録は大切な個人情報です。「**アプリのロック**」をオンにすると、開くたびに **Face ID・Touch ID・指紋** (または端末のパスコード・PIN) で本人か確かめます。ほかのアプリを 30 秒以上使ってから戻ったときも確かめます。"
          ],
          "steps": [
            "「**設定 → 安全とバックアップ → アプリのロック**」のスイッチをオンにします。",
            "顔・指紋で確認すると、それからはご本人だけが開けます。",
            "オフにするときも、スイッチを切って確認します。"
          ],
          "tips": [
            "Web 版・インストールした Web アプリでも使えます: Windows Hello、Mac の Touch ID、スマホの指紋・画面ロック (https:// で開いたページで使えます)。",
            "顔・指紋は端末が確かめます。アプリには渡りません。"
          ]
        },
        {
          "id": "medicines",
          "title": "お薬を登録する",
          "img": "okusuri",
          "body": [
            "「**お薬手帳**」タブを開きます。いま飲んでいるお薬が上に、その下に病院・薬局ごとの処方が並びます。"
          ],
          "steps": [
            "「**撮影して登録**」: 処方箋・お薬の説明書・薬袋を撮影します (次の項目)。",
            "「**手で入力**」: 薬の名前・量・飲み方・日数を入力します。",
            "「**市販薬**」: 処方箋なしで買ったお薬を記録します。",
            "「**お薬手帳を見る**」: これまでの処方の一覧へ移ります。"
          ],
          "tips": [
            "薬局では、いちばん上の「**薬局で見せる (いま飲んでいるお薬)**」を押して画面を見せてください。「**お薬の一覧を印刷・共有**」で紙や PDF にもできます。",
            "処方された日数から、いま飲んでいるお薬を自動で判断します。"
          ]
        },
        {
          "id": "scan",
          "title": "処方箋を読み取る",
          "img": "scan",
          "body": [
            "多くの薬局では、お薬の説明書に QR コード (JAHIS) が印刷されています。読み取ると、すべてのお薬が正確に登録されます。",
            "QR コードがなくても大丈夫です。**処方箋・お薬手帳のシール・お薬の説明書・薬袋**を撮影すると、書かれているお薬を全部まとめて入力します。"
          ],
          "steps": [
            "「**QR コードを読み取る**」を押してカメラを向けるか、写真を選びます。",
            "QR コードがないときは「**お薬のシールを読み取る**」。文字は端末の中で読み取り、すべてのお薬の名前・量・飲み方・日数を入力します。",
            "お薬の名前は、医療用医薬品の一覧と 1 つずつ照らし合わせます。一覧にない名前には印と候補が出るので、押すだけで直せます。",
            "写真と見比べて、違うところを直してから保存します。"
          ],
          "tips": [
            "明るい場所で紙を平らにし、画面いっぱいに撮影してください。お薬がいくつ書かれていても、紙は 1 枚ずつ撮ります。"
          ],
          "badge": "NEW"
        },
        {
          "id": "otc",
          "title": "市販薬の箱を撮って記録",
          "img": "otc",
          "body": [
            "ドラッグストアで買ったお薬を記録するとき (「**お薬手帳 → 市販薬**」)、箱を撮影すると **商品名・メーカー・区分** (第1類医薬品など) を読み取って入力します。"
          ],
          "steps": [
            "「箱の写真から読み取る」の「**カメラ**」(または「**写真から**」) を押します。",
            "名前とメーカーを確認します。名前が違うときは、ほかの候補から選ぶか直接直します。",
            "購入日を選んで保存します。一覧には箱の写真が出ます。"
          ],
          "tips": [
            "箱の正面を画面いっぱいに、商品名が大きくまっすぐ写るように撮ってください。文字の読み取りは端末の中だけで行い、写真は送りません。"
          ]
        },
        {
          "id": "photos",
          "title": "写真を記録といっしょに保存",
          "img": "photos",
          "body": [
            "読み取りに使った写真 (処方箋・お薬の説明書・お薬のシール・QR コードの写真・市販薬の箱) は、その記録といっしょに保存されます。あとから元の紙を確かめられます。"
          ],
          "steps": [
            "処方を開き (「**お薬手帳 → 編集**」)、「**処方の写真**」を見ます。",
            "「**処方箋・説明書を撮る**」「**写真から**」で写真を足せます。✕ で外せます。",
            "一覧の写真を押すと大きく表示されます。"
          ],
          "tips": [
            "写真は端末に保存され、バックアップと iCloud・Google ドライブの同期 (暗号化) にも入ります。"
          ]
        },
        {
          "id": "reminders",
          "title": "飲む時間のお知らせ",
          "img": "notifications",
          "body": [
            "「朝食後」などの飲み方から、お知らせの時刻を自動で作ります。時刻はお薬ごとに変えられます。"
          ],
          "steps": [
            "アプリが通知の許可を求めたら「許可」を選びます。",
            "お知らせが来たら「**飲んだ**」を押します。飲み忘れは「**通知**」に残ります。",
            "頓服薬は、次に飲める時刻をタイマーでお知らせします。"
          ]
        },
        {
          "id": "widget",
          "title": "ホーム画面のウィジェット (iPhone・iPad)",
          "img": "widget",
          "badge": "NEW",
          "wide": true,
          "highlight": true,
          "body": [
            "アプリを開かなくても、次に飲むお薬がわかります。時間になったら、ウィジェットの「**飲んだ**」を押すだけで記録できます。"
          ],
          "steps": [
            "ホーム画面の空いている所を長押しし、「**編集**」(または「**＋**」) からウィジェットを追加します。",
            "「お薬手帳 PHR」を探し、小 (次のお薬) か中 (見守る人のひとこと、最新の血圧・体重、次の通院) を選びます。",
            "ロック画面は、長押しして「**カスタマイズ**」から小さいウィジェットを追加すると、次のお薬が出ます。"
          ],
          "tips": [
            "「**飲んだ**」のボタンは iOS 17 以降で使えます。それより前では、ウィジェットを押すとアプリが開きます。",
            "「アプリのロック」をオンにしていても、ウィジェットは画面を見た人に見えます。見せたくないときはウィジェットを外してください。"
          ]
        },
        {
          "id": "interactions",
          "title": "飲み合わせチェック",
          "img": "interactions",
          "body": [
            "よく使われる約 50 成分について、同じ成分の重複・同じ種類の薬・飲み合わせ・過去のアレルギーをお知らせします。",
            "市販薬を買う前に確認することもできます。"
          ],
          "tips": [
            "参考情報です。すべての組み合わせを確認できるわけではありません。飲み方を変える前に、医師・薬剤師にご相談ください。"
          ]
        },
        {
          "id": "timeline",
          "title": "経過と医療の記録",
          "img": "timeline",
          "body": [
            "「**経過**」タブでは、受診・病気・処方・お薬の変更・体調メモ・健康診断・検査結果・予防接種を、年ごとに新しい順で確認できます。年の見出しは、スクロールしても画面の上に残ります。"
          ],
          "steps": [
            "いちばん上の 5 つのボタン「**受診・病気**」「**体調メモ**」「**健康診断**」「**検査結果**」「**予防接種**」から、すぐに記録を追加できます。",
            "「**すべて**」「**受診・病気**」「**お薬**」「**検査**」「**予防接種**」「**体調メモ**」「**健康診断**」で、種類ごとに絞り込めます。",
            "記録を押すと「**医療の記録**」で開き、内容を直せます。ゴミ箱のアイコンで削除します (ゴミ箱から元に戻せます)。"
          ],
          "tips": [
            "体調メモには、その日の体調・症状を気軽に残せます。受診のときに医師に見せると、経過を伝えやすくなります。"
          ]
        },
        {
          "id": "health",
          "title": "健康記録",
          "img": "vitals",
          "body": [
            "「**健康記録**」タブには、歩数・体重・血圧・血糖値・HbA1c などを記録します。"
          ],
          "tips": [
            "「**測定機器から取り込む**」で、血圧計・体重計・体温計・心拍計の値を Bluetooth や、機器のアプリの CSV ファイルから取り込めます。"
          ],
          "steps": [
            "カードの右の「**＋**」を押すと、今の値をすぐに記録できます。",
            "項目名を押すと、推移のグラフと詳しい記録が見られます。",
            "「**表示する項目を選ぶ**」で、使う項目だけを並べられます。"
          ]
        },
        {
          "id": "mypage",
          "title": "マイページ",
          "img": "profile",
          "body": [
            "「**マイページ**」には、ご本人の写真・お名前・年齢・血液型と、アプリのほかの機能へのボタンがまとまっています。"
          ],
          "steps": [
            "「**緊急時の医療情報**」「**家族**」「**医療の記録**」「**体調メモ**」「**医療費の記録**」「**母子手帳**」「**医療証**」「**通院の予定**」「**ダッシュボード**」「**測定機器**」「**設定**」「**ゴミ箱**」を開けます。",
            "「**基本情報**」「**医療情報**」の「**編集**」で、生年月日・アレルギー・持病・保険証などを入力します。"
          ]
        },
        {
          "id": "appointments",
          "title": "通院の予定",
          "img": "appointments",
          "body": [
            "「**マイページ → 通院の予定**」で、受診日やお薬を受け取る日を登録します。前日にお知らせします。"
          ],
          "steps": [
            "「**予定を追加**」を押し、日時と病院を選びます。",
            "受診後に「**済みにする**」を押すと、経過に記録されます。"
          ]
        },
        {
          "id": "emergency",
          "title": "緊急時の医療情報",
          "img": "emergency",
          "body": [
            "血液型・アレルギー・副作用歴・持病・飲んでいるお薬・緊急連絡先を 1 画面にまとめ、救急隊や医師に見せられます。"
          ],
          "tips": [
            "元気なうちに、ご自身とご家族の分を入力しておきましょう。"
          ]
        },
        {
          "id": "family",
          "title": "家族の記録",
          "img": "family",
          "body": [
            "家族ひとりずつに、お薬手帳・健康記録・お知らせがあります。右上の丸い写真を押して、家族の記録に切り替えます。"
          ],
          "steps": [
            "「**マイページ → 家族**」を開きます。",
            "名前と続柄を入れて「**追加して切り替える**」を押します。",
            "丸い写真を押すと、顔写真を設定できます。"
          ]
        },
        {
          "id": "boshi",
          "title": "母子手帳",
          "img": "boshi",
          "body": [
            "小学校に入る前のお子さんと、妊娠中の方には「**母子手帳**」があります (「**マイページ → 母子手帳**」)。紙の母子手帳の大事なところを、スマホにも残せます。"
          ],
          "steps": [
            "「**子ども**」: いまの月齢、「**生まれたときの記録**」(週数・体重・身長・頭囲・胸囲・分娩の方法)、「**乳幼児健診**」の時期と記録、成長のグラフ、予防接種の予定。",
            "「**妊娠**」: 出産予定日から妊娠週数を出し、「**妊婦健診**」の記録を残します。",
            "双子や、きょうだいの手帳は上のボタンで切り替えます。"
          ],
          "tips": [
            "健診の時期は目安です。お住まいの市区町村の案内もあわせてご確認ください。"
          ]
        },
        {
          "id": "aids",
          "title": "医療証・受給者証",
          "img": "aids",
          "body": [
            "子ども医療費・ひとり親・重度障害・指定難病などの **医療証・受給者証** の番号・有効期限・写真を残せます (「**マイページ → 医療証**」)。"
          ],
          "steps": [
            "「**医療証を登録**」を押し、種類・自治体・公費負担者番号・受給者番号・窓口の自己負担・有効期間を入れます。",
            "証の表・裏の写真もいっしょに保存できます。",
            "有効期間内の証には「**有効**」と表示されます。"
          ],
          "tips": [
            "受診のときは、保険証 (マイナ保険証) といっしょに実物の医療証を窓口に出してください。"
          ]
        },
        {
          "id": "expenses",
          "title": "医療費の記録",
          "img": "expenses",
          "body": [
            "病院・薬局で支払った金額を記録します。年間の合計は医療費控除の目安になり、国税庁の「医療費控除の明細書」の形式で CSV に書き出せます。"
          ]
        },
        {
          "id": "settings",
          "title": "設定・バックアップ・同期",
          "img": "settings",
          "body": [
            "「**設定**」は、マイページ (または右上の丸い写真) から開きます。項目は「**言語と地域**」「**見た目**」「**ホームと健康記録**」「**通知とウィジェット**」「**安全とバックアップ**」「**このアプリについて**」に分かれています。",
            "表示言語 (日本語・English・Tiếng Việt)、**日付の表示形式**、文字の大きさ、ライト／ダーク、アプリの色を変更できます。",
            "「**下のメニューの形**」は「**浮かせる**」「**下端にぴったり**」から選べます。項目は、上の「**設定を探す**」に入力するとすぐ見つかります。"
          ],
          "steps": [
            "**バックアップ**: ファイルに書き出して、安全な場所 (クラウドやパソコン) に保存します。同期をオンにしているときは、先に iCloud・Google ドライブの記録を取り込んでから書き出すので、ファイルにはいつもすべての記録が入ります。新しいスマホで復元できます。",
            "**同期**: iCloud または Google ドライブとの同期をパスワード付きでオンにすると、スマホ・タブレット・パソコンで同じ記録を使えます。記録はそのパスワードで暗号化されます。"
          ],
          "tips": [
            "同期はクラウドの記録を上書きしません。いつもクラウドにある記録を取り込んでから保存します。復元も記録を足すだけで、端末の記録は消えません。",
            "同期のパスワードはすべての端末で同じものを使います。忘れたときは新しく設定できます。前のクラウドのファイルは消さずに残します。",
            "iCloud・Google ドライブに同期した記録を消すときは「**クラウドの記録をすべて削除**」。この端末の記録は残ります。",
            "お試しが終わったら「**サンプルデータを消す**」。サンプルだけが消え、ご自分の記録は残ります。"
          ]
        },
        {
          "id": "trash",
          "title": "ゴミ箱: 削除した記録を元に戻す",
          "img": "trash",
          "body": [
            "削除した記録・家族はすぐには消えず、「**ゴミ箱**」に移ります。同期しているほかの端末で削除したものもここに入るので、知らないうちに記録が消えることはありません。"
          ],
          "steps": [
            "「**マイページ → ゴミ箱**」(または 設定 → 安全とバックアップ) を開きます。",
            "上の名前で、家族ごとに絞り込めます。",
            "「**元に戻す**」で記録 (家族なら、その人の記録・写真ごと) が戻ります。",
            "「**完全に削除**」で写真ごと、同期しているすべての端末から消えます。「**ゴミ箱を空にする**」ですべてを完全に削除します。"
          ],
          "tips": [
            "ゴミ箱に 1 年たったものは自動で完全に削除されます。"
          ]
        },
        {
          "id": "install",
          "title": "Web 版を使う",
          "img": "install",
          "body": [
            "パソコン・タブレット・スマホのブラウザで okusuri-phr.com を開き、ホーム画面に追加すると、アプリのように (オフラインでも) 使えます。"
          ],
          "tips": [
            "iPhone では App Store のアプリをお使いください。Safari では、しばらく開かないサイトのデータが消えることがあります。ホーム画面に追加すると消えません。"
          ]
        },
        {
          "id": "desktop",
          "title": "パソコン (Windows・Mac) のアプリ",
          "img": "desktop",
          "wide": true,
          "body": [
            "パソコンでは **Chrome・Edge** で okusuri-phr.com を開き、アドレスバーの右のインストールのアイコン、または「**設定 → アプリとして使う → アプリをインストール**」でインストールします。スタートメニュー・タスクバー・Dock から専用のウィンドウで開き、オフラインでも使えます。"
          ],
          "steps": [
            "ブラウザのバーのないウィンドウです。画面がいちばん上まで広がり、左上 (ウィンドウのボタンと同じ行) に「**← 戻る**」ボタンがあります。",
            "左のメニューの上には、お名前と「**薬局で見せる**」「**処方箋を読み取る**」「**飲み合わせ**」「**通院の予定**」「**緊急時の情報**」のボタン、その下に各ページが並びます。お知らせのベルは右上です。",
            "上の見出しの部分をドラッグするとウィンドウを動かせます。ウィンドウを細くすると、スマホと同じ画面になります。",
            "左のメニューは下の「**メニューを細くする**」で細くできます。長いページは「**↑ トップへ**」で先頭に戻れます。"
          ],
          "tips": [
            "ほかの人も使うパソコンでは、Windows Hello (顔・指紋・PIN) でアプリのロックをかけておくと安心です。"
          ]
        },
        {
          "id": "android",
          "title": "Android のスマホ",
          "os": "android",
          "body": [
            "Android では **Chrome** で okusuri-phr.com を開き、「**アプリをインストール**」(またはメニュー ⋮ →「**ホーム画面に追加**」) を押します。アイコンから全画面で開き、オフラインでも使えます。"
          ],
          "steps": [
            "「**アプリのロック**」をオンにすると、指紋・顔 (スマホの画面ロック) で開けます。",
            "飲む時間のお知らせは、アプリを開いている間に通知で出ます。インストールしたまま使ってください。",
            "「設定」で **Google ドライブ** の同期をオンにすると、パソコンやほかの端末と同じ記録を使えます。"
          ],
          "tips": [
            "ときどきバックアップしてください (設定 → バックアップ)。Web アプリの記録は Chrome の中にあり、Chrome のサイトのデータを消すと記録も消えます。"
          ]
        }
      ]
    }
  }
};
