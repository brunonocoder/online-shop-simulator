// ===== v3.3 words for Phố Mới and a bigger newspaper (owner: content writer agent) =====
// phoMoiChat(id) -> [lines] in the current LANG, a random variant per call ([] for an unknown id).
// Ids: clerk, atm, phone, cashier, pump, security, express_ask ({p} product, {t} seconds), express_ok, express_fail, street.
// Function declarations only: the data is built on first call, so load order never matters.
function _pmcData(){return{
 clerk:{vi:[
  ['Em gửi hàng hả? Để lên cân đây chị dán mã cho.','Nay vắng khách, chị làm lẹ cho em.'],
  ['Ủa, nay tự mang ra luôn hả? Siêng dữ ha.','Gói kỹ vầy chị khỏi lo bể.'],
  ['Băng keo dán thẳng băng, chị chấm em mười điểm.','Mà ghi số điện thoại người nhận rõ rõ giùm chị nha.'],
  ['Mưa vầy đơn đi tỉnh chậm á em.','Chị bọc thêm lớp ni lông cho chắc nghen.'],
  ['Cuối tháng đông quá trời, em đứng đợi chị xíu nha.','Ông kia gửi một lần ba chục kiện lận.']],
 en:[
  ['Sending parcels? Pop them on the scale and I\'ll label them.','Quiet day, so I\'ll be quick.'],
  ['Bringing them in yourself today? Look at you.','Packed like this, nothing\'s breaking.'],
  ['That tape is dead straight. Ten out of ten.','Just write the buyer\'s number nice and clear for me.'],
  ['Parcels to the provinces crawl in this rain.','I\'ll add a plastic layer, just in case.'],
  ['End of the month is chaos. Give me a sec.','That man over there brought thirty boxes at once.']]},
 atm:{vi:[
  ['Rút tiền thì vô trong nha con, máy bên trái chạy ngon hơn.','Nhớ rút thẻ ra rồi hẵng đi á.'],
  ['Máy mới nạp tiền hồi sáng, rút thoải mái.','Xe dựng sát lề giùm chú nghen.'],
  ['Bíp bíp... Vui lòng nhập mã PIN.','(Chú bảo vệ quay mặt chỗ khác cho lịch sự.)'],
  ['Đầu tháng người ta xếp hàng rút lương dài thòng.','Nay vắng, con vô lẹ đi.'],
  ['Tiền hàng về chưa con? Thấy mặt tươi rói vầy chắc về rồi ha.']],
 en:[
  ['The cash machine\'s inside. The left one behaves better.','Don\'t walk off without your card.'],
  ['They refilled it this morning, so you\'re fine.','Park the bike by the kerb for me, would you?'],
  ['Beep beep... Please enter your PIN.','(The guard politely looks the other way.)'],
  ['Start of the month, the payday queue goes round the block.','It\'s quiet now. In you go.'],
  ['Has your shop money come in? You look happy, so I\'m guessing yes.']]},
 phone:{vi:[
  ['Chụp hình bán hàng hả em? Gắn cái ống kính này vô là nét căng.','Anh xài nó chụp đồ cho mấy shop quen hoài.'],
  ['Màn hình bể vầy mà vẫn chạy, điện thoại em lì ghê.','Bữa nào rảnh ghé anh dán cường lực cho.'],
  ['Pin chai rồi đó em, live một tiếng là sập nguồn.','Mang theo cục sạc dự phòng cho chắc.'],
  ['Ánh sáng là số một nha, đứng gần cửa sổ chụp là đẹp liền.','Đừng bật flash, đồ bóng lên nhìn kỳ lắm.'],
  ['Ngồi chơi uống miếng trà đá nè, anh đang ráp máy cho khách.','Xong cái này là tới em liền.']],
 en:[
  ['Shooting product photos? Clip this lens on and it\'s razor sharp.','I use it for my regular shops all the time.'],
  ['Cracked screen and still going. Tough little phone.','Drop by sometime and I\'ll put a screen protector on.'],
  ['Your battery\'s tired. One hour of live and it\'ll die on you.','Carry a power bank, to be safe.'],
  ['Light is everything. Stand by a window and it looks great.','Skip the flash, shiny things look weird.'],
  ['Have a seat, there\'s iced tea. I\'m fixing a customer\'s phone.','You\'re next once this is done.']]},
 cashier:{vi:[
  ['Dạ chào mừng ghé Tiện Lợi 24h! Cà phê đá mới pha nè.','Bánh bông lan cũng mới về luôn đó.'],
  ['Ca đêm mà gặp khách quen là vui liền á.','Bữa nay mình lấy như cũ hông?'],
  ['Dạ của mình hết nhiêu đây, quét mã hay tiền mặt ạ?','Mình có lấy bịch hông?'],
  ['Trời nóng vầy ai vô cũng hỏi nước đá trước tiên.','Tủ mát mới nhập nước sâm đó, ngon lắm.'],
  ['Hồi tối có anh shipper ngủ gục ngay quầy luôn.','Nghề giao hàng cực thiệt chớ.']],
 en:[
  ['Hi, welcome to the 24h mart! Fresh iced coffee\'s just made.','The sponge cakes came in fresh too.'],
  ['Night shift is nicer when a regular walks in.','The usual today?'],
  ['Here\'s your total. QR code or cash?','Need a bag?'],
  ['In this heat, everyone asks for ice before anything else.','We just stocked herbal tea in the fridge. It\'s good.'],
  ['Last night a courier fell asleep right on the counter.','Delivery is hard work, honestly.']]},
 pump:{vi:[
  ['Đổ nhiêu em? Đầy bình luôn hông?','Tắt máy giùm anh nha.'],
  ['Chạy giao hàng suốt vầy là hao xăng dữ lắm à.','Đổ đầy cho yên tâm, kẹt giữa đường là mệt.'],
  ['Xe này nghe máy êm ru, chăm kỹ ghê.','Bữa nào nhớ thay nhớt nghen.'],
  ['Trưa nắng chang chang mà còn chạy đơn, phục em thiệt.','Uống miếng nước rồi hẵng đi.'],
  ['Dạo này giá xăng lên xuống hoài, anh cũng hổng biết đường nào lần.','Thôi cần nhiêu đổ nhiêu.']],
 en:[
  ['How much? Fill it up?','Engine off for me, please.'],
  ['Running deliveries all day really eats fuel.','Fill up. Running dry halfway is no fun.'],
  ['Engine sounds smooth. You look after it.','Don\'t forget an oil change soon.'],
  ['Out on deliveries in this midday sun? Respect.','Have some water before you go.'],
  ['Fuel prices keep bouncing around. I\'ve given up guessing.','Just put in what you need.']]},
 security:{vi:[
  ['Giao hàng hả con? Ghi tên vô sổ giùm chú.','Đi thang máy bên trái nha, bên phải đang sửa.'],
  ['Con lại tới nữa hả? Riết rồi chú nhớ mặt luôn.','Lên lẹ đi, khách đợi kìa.'],
  ['Xe dựng ngay vạch vàng nha con, đừng chắn lối đi.','Chú canh cho, khỏi lo.'],
  ['Mấy cô lầu mười đặt hàng quá trời, ngày nào cũng có kiện.','Chú nhận giùm muốn hết chỗ để luôn.'],
  ['Mưa thì vô đây trú nè con, ướt hết hàng bây giờ.','Chú mới pha bình trà nóng đó.']],
 en:[
  ['Delivery, kid? Sign the book for me.','Take the left lift, the right one\'s being fixed.'],
  ['You again? I know your face by now.','Go on up, they\'re waiting.'],
  ['Park on the yellow line, don\'t block the walkway.','I\'ll keep an eye on it.'],
  ['The ladies on the tenth floor order something every single day.','I\'m running out of room for their parcels.'],
  ['If it rains, shelter in here. You\'ll soak the parcels.','I\'ve just made a pot of hot tea.']]},
 express_ask:{vi:[
  ['Shop ơi! Em ở Chung cư Phố Mới, cần gấp một {p}.','Giao trong {t} giây được hông? Em bo thêm!'],
  ['Alo shop hả? Tối nay nhà có tiệc mà em quên mua {p}.','Chạy qua chung cư giùm em trong {t} giây nha, em đợi dưới sảnh.'],
  ['Shop còn {p} hông? Em lấy liền một cái.','Em sắp đi làm rồi, {t} giây nữa là em phải ra xe á.'],
  ['Cứu em với shop ơi, mai sinh nhật mẹ mà chưa có quà!','Một {p} lên chung cư trong {t} giây nha. Gửi chú bảo vệ cũng được.'],
  ['Shop ơi, hồi tối em coi live, ưng cái {p} quá trời.','Nhà em ở chung cư đầu đại lộ, {t} giây tới kịp hông shop?']],
 en:[
  ['Hi shop! I\'m at New Town Apartments and I need a {p}, fast.','Can you get it here in {t} seconds? I\'ll tip!'],
  ['Hello, is this the shop? We\'ve got a party tonight and I forgot the {p}.','Could you ride over in {t} seconds? I\'ll wait in the lobby.'],
  ['Do you still have the {p}? I\'ll take one.','I leave for work in {t} seconds, so it\'s tight.'],
  ['Help! It\'s my mum\'s birthday tomorrow and I\'ve got nothing.','One {p} to the apartments in {t} seconds? Leave it with the guard if you like.'],
  ['Hi shop, I watched your live last night and loved the {p}.','I\'m in the block by the avenue. {t} seconds, doable?']]},
 express_ok:{vi:[
  ['Trời ơi lẹ dữ vậy! Cảm ơn shop nhiều nha.','Tiền bo nè, uống ly cà phê cho mát.'],
  ['Kịp rồi kịp rồi! Shop dễ thương quá trời.','Lần sau em ủng hộ tiếp nha.'],
  ['Hàng đẹp y hình luôn. Để em đánh giá năm sao liền.'],
  ['Ui, chạy xe mồ hôi nhễ nhại vầy. Cầm chai nước nè shop.','Cảm ơn nhiều nghen!'],
  ['Mẹ em chắc vui lắm. Em giới thiệu shop cho cả tầng luôn á.']],
 en:[
  ['Wow, that was quick! Thank you so much.','Here\'s a tip, grab yourself an iced coffee.'],
  ['Just in time! You\'re a lifesaver.','I\'ll be back for more.'],
  ['Looks exactly like the photos. Five stars, right now.'],
  ['You\'re soaked in sweat from the ride. Take this water.','Thanks a lot!'],
  ['My mum\'s going to love it. I\'m telling the whole floor about you.']]},
 express_fail:{vi:[
  ['Thôi shop ơi, em phải đi rồi...','Để lần sau vậy nha.'],
  ['Em đợi dưới sảnh nãy giờ mà hổng thấy shop đâu.','Thôi để em ra tiệm mua đỡ.'],
  ['Tiệc bắt đầu rồi shop ơi. Hông sao, lần sau lẹ hơn xíu nha.'],
  ['Ui, trễ mất rồi. Em hơi buồn á, mà hông trách shop đâu.'],
  ['Chú bảo vệ nói nãy giờ hổng ai tới hết. Tiếc ghê.']],
 en:[
  ['Sorry, I have to go now...','Maybe next time.'],
  ['I waited in the lobby all this time and you never came.','I\'ll just pick one up down the road.'],
  ['The party\'s started. It\'s okay, just a bit quicker next time?'],
  ['Oh, too late. I\'m a bit sad, but I don\'t blame you.'],
  ['The guard says nobody came by. Such a shame.']]},
 street:{vi:[
  ['Ê, nghe nói chung cư mới còn trống mấy căn đó.','Giá thuê chắc hổng rẻ đâu.'],
  ['Giờ tan tầm đại lộ kẹt cứng, đi đường ven biển cho lẹ.'],
  ['Bánh tráng trộn đầu hẻm nay có thêm trứng cút, ngon bá cháy.'],
  ['Ông bơm xăng bên kia làm lẹ lắm, khỏi đợi.'],
  ['Chiều nay bưu cục đông ghê, toàn mấy shop online đi gửi hàng.'],
  ['Trời sắp mưa rồi, ai phơi đồ lấy vô lẹ nha!']],
 en:[
  ['Apparently the new apartment block still has a few units free.','Can\'t be cheap, though.'],
  ['The avenue\'s jammed at rush hour. Take the coast road.'],
  ['The rice-paper salad cart added quail eggs. So good.'],
  ['The guy at the petrol station is quick, you never wait long.'],
  ['The post office is packed this afternoon. All online sellers.'],
  ['Rain\'s coming! Get your washing in!']]}
}}
function phoMoiChat(id){const D=phoMoiChat.D||(phoMoiChat.D=_pmcData()),e=D[id];if(!e)return[];
  const L=e[typeof LANG!=='undefined'&&LANG==='en'?'en':'vi'];return L[Math.floor(Math.random()*L.length)%L.length].slice()}

// ---------- Báo Chợ Phiên: bigger pools, mixed in per month (all fictional, in-game only) ----------
// Each item is [vi, en] or [vi, en, [calendar months]] for seasonal items.
function _bcpData(){const RAIN=[5,6,7,8,9,10,11];return{
 mk:[
  ['Sàn thử nút hỏi shop bằng giọng nói; người bán nhận cả chục tin "alo alo" mỗi ngày.','The platform tests voice questions; sellers now get a dozen "hello? hello?" clips a day.'],
  ['Khảo sát vui: 7/10 người mua đọc đánh giá 1 sao trước tiên.','Fun poll: 7 in 10 buyers read the one-star reviews first.'],
  ['Mã freeship cuối tháng hết sạch trong 4 phút, người mua than "chưa kịp bấm".','End-of-month free-shipping codes gone in 4 minutes. Buyers: "I didn\'t even get to tap."'],
  ['Một nhóm người bán tự đếm: live sau 9 giờ tối đông người xem nhất.','A sellers\' group did the counting: lives after 9 pm draw the biggest crowds.'],
  ['Sàn nhắc: ảnh bìa không được ghi chữ "RẺ NHẤT" to hơn cả sản phẩm.','Reminder: cover photos may not show "CHEAPEST" bigger than the product itself.'],
  ['Đơn huỷ vì "đặt nhầm màu" tăng; người bán xin thêm nút "chắc chưa?".','Cancellations for "wrong colour" are up; sellers ask for an "Are you sure?" button.'],
  ['Giá quảng cáo từ khoá "quà tặng" tăng gần gấp đôi mùa lễ.','Ads on the keyword "gift" nearly double in price over the holidays.',[11,12,1,2]],
  ['Người bán nhỏ chia sẻ: trả lời tin nhắn trong 5 phút là chốt đơn nhiều hơn hẳn.','Small sellers say replying within 5 minutes closes noticeably more orders.'],
  ['Hàng hoàn vì "không giống hình" vẫn đứng đầu danh sách khiếu nại.','Returns for "not as pictured" still top the complaints list.'],
  ['Sàn ra huy hiệu "Shop giao nhanh" cho người bán đóng gói trong 24 giờ.','A new "Fast Shipper" badge for shops that pack within 24 hours.'],
  ['Mùa tựu trường: balo, bút màu, bình nước bán chạy gấp ba.','Back to school: backpacks, crayons and water bottles sell three times faster.',[8,9]],
  ['Combo "mua 2 tặng 1" kéo giá trị đơn lên, nhưng tính sai phí là lãi bay.','"Buy 2 get 1" lifts basket size, but get the fees wrong and the margin vanishes.'],
  ['Người mua ngày càng hỏi "có video thật hông shop?" trước khi đặt.','More buyers ask "got a real video?" before they order.'],
  ['Sàn tính ẩn đánh giá chỉ có sao không có chữ; người bán chia hai phe.','The platform may hide star-only reviews with no text; sellers are split.'],
  ['Một shop gốm tăng 30% đơn chỉ nhờ chụp lại ảnh dưới nắng sớm.','A pottery shop gets 30% more orders just by reshooting in morning light.'],
  ['Đơn vị vận chuyển hứa giao trong ngày nội thành, trừ khi mưa, kẹt xe hoặc thứ hai.','Couriers promise same-day in the city, except in rain, traffic, or on Mondays.'],
  ['Khảo sát: voucher shop dưới 10% bị người mua chê "không đủ hấp dẫn".','Survey: buyers call shop vouchers under 10% "not exciting".'],
  ['Mô tả phải ghi kích thước rõ: "vừa tay" không còn được tính là số đo.','Listings need real sizes: "fits in your hand" no longer counts as a measurement.'],
  ['Giờ vàng 12 giờ trưa: dân văn phòng chốt đơn giờ nghỉ, sếp hổng hay biết.','Noon flash hour: office workers check out on lunch break, the boss none the wiser.'],
  ['Nhiều shop đổi xốp hơi sang giấy chống sốc để bớt rác nhựa.','Many shops swap bubble wrap for paper padding to cut plastic.'],
  ['Khách quay lại nhiều nhất ở các shop gửi kèm thiệp viết tay.','Repeat buyers are highest at shops that tuck in a handwritten note.'],
  ['Sàn cảnh báo chiêu "5 sao đổi quà": phát hiện là gỡ đánh giá, trừ điểm.','Warning: "5 stars for a gift" schemes get reviews removed and points added.'],
  ['Bạn đọc nói hàng đặt trước vẫn ổn, miễn ghi rõ ngày giao.','Readers say pre-orders are fine, as long as the ship date is clear.'],
  ['Hộp carton cỡ nhỏ lên giá thêm vài trăm đồng mỗi cái.','Small cardboard boxes now cost a few hundred dong more each.'],
  ['Live có người thử đồ thật giữ chân người xem lâu gấp đôi live chỉ đọc giá.','Lives where someone actually tries the product hold viewers twice as long.'],
  ['Sàn thêm bộ lọc "shop gần bạn", hàng xóm bắt đầu mua của nhau.','A new "shops near you" filter: neighbours start buying from each other.'],
  ['Từ khoá "rẻ" chen chúc, còn "bền" thì ít ai giành, người bán mách nhau.','"Cheap" is a crowded keyword, sellers whisper; "durable" is wide open.'],
  ['Shop mới được ưu tiên hiển thị 2 tuần đầu: tranh thủ đăng đủ ảnh, mô tả.','New shops get a 2-week visibility boost: use it with full photos and text.'],
  ['Giao ra đảo và vùng xa vẫn mất 5–7 ngày; người bán nên báo khách trước.','Island and remote deliveries still take 5–7 days; tell buyers up front.'],
  ['Người mua lớn tuổi đặt online ngày càng nhiều, và thích gọi điện hỏi trước.','More older buyers shop online, and they like to phone first.'],
  ['Mẹo cũ vẫn ăn: tên sản phẩm ngắn, rõ, có chất liệu và kích cỡ.','The old trick still works: short titles with material and size.'],
  ['Trào lưu quay clip mở hàng: shop nào gói đẹp được khen lây.','The unboxing-video trend: shops that pack neatly get praised along the way.'],
  ['Sàn nhắc: trả lời đánh giá xấu lịch sự giữ khách hơn là cãi tay đôi.','Reminder: a polite reply to a bad review keeps more buyers than an argument.'],
  ['Mùa mưa: áo mưa, ủng, túi chống nước bán vọt lên sau 3 giờ chiều.','Rainy season: raincoats, boots and dry bags spike after 3 pm.',RAIN],
  ['Phí thu hộ khi nhận hàng giữ nguyên; người bán vẫn khuyên khách chuyển khoản.','Cash-on-delivery fees unchanged; sellers still nudge buyers to pay by transfer.'],
  ['Người bán lập "hội gói hàng khuya", chia nhau mẹo dán băng keo một đường.','Sellers form a "late-night packers club" to swap one-stroke taping tips.'],
  ['Sàn thử giao lại miễn phí nếu lần đầu người mua vắng nhà.','Trial: free redelivery when the buyer is out the first time.'],
  ['Ảnh có bàn tay cầm sản phẩm giúp khách hình dung kích cỡ, lượt bấm tăng rõ.','Photos with a hand holding the product help buyers judge size; clicks go up.'],
  ['Dân săn deal nửa đêm than buồn ngủ, nhưng vẫn canh.','Midnight deal hunters say they\'re sleepy. They\'re still watching.'],
  ['Shop có chính sách đổi trả rõ ràng lại bị hoàn ít hơn. Nghe ngược mà đúng.','Shops with clear return policies get fewer returns. Odd, but true.']],
 hood:[
  ['Chị Thu ở bưu cục treo bảng "Gói kỹ – gửi lẹ – cười nhiều". Khách cười thiệt.','Chị Thu at the post office put up a sign: "Pack well, send fast, smile lots." People do smile.'],
  ['Bưu cục Phố Mới mở thêm quầy chiều thứ bảy, shop online trong xóm mừng ra mặt.','The New Town post office opens on Saturday afternoons now. Local sellers are thrilled.'],
  ['Tiện Lợi 24h hết sạch cà phê đá lúc 2 giờ sáng. Thu ngân nói: "Toàn dân gói hàng."','The 24h mart sold out of iced coffee at 2 am. The cashier: "All packers."'],
  ['Cô thu ngân Tiện Lợi 24h nhớ tên gần hết khách quen trong xóm.','The 24h mart cashier knows nearly every regular by name.'],
  ['Cây xăng Phố Mới làm thêm mái che, shipper ghé trú mưa đông như họp chợ.','The petrol station adds a roof; couriers shelter there like it\'s market day.',RAIN],
  ['Anh bơm xăng khoe mới học vá ruột xe trong năm phút.','The pump attendant can now patch an inner tube in five minutes, he says.'],
  ['Giờ tan tầm đại lộ kẹt tới đầu hẻm, bà con rủ nhau chạy đường ven biển.','The avenue jams back to the alley at rush hour; everyone takes the coast road.'],
  ['Đèn đỏ ngã tư đại lộ được chỉnh dài thêm 10 giây, cánh xe ôm lắc đầu.','The avenue lights now run 10 seconds longer. The bike-taxi drivers shake their heads.'],
  ['Chú Hai bảo vệ chung cư nhận giùm 47 kiện hàng trong một ngày. Kỷ lục mới.','Chú Hai, the apartment guard, signed for 47 parcels in one day. A new record.'],
  ['Chung cư Phố Mới làm trung thu cho con nít, lồng đèn giăng kín sảnh.','New Town Apartments throws a mid-autumn party; lanterns fill the lobby.',[9]],
  ['Cư dân chung cư lập nhóm chat "mua chung", shop trong xóm bị réo tên hoài.','Apartment residents start a "group buy" chat; local shops get tagged constantly.'],
  ['Ngân hàng đầu phố thay ATM mới, chú bảo vệ đứng chỉ từng người.','The bank gets a new ATM; the guard walks everyone through it.'],
  ['Anh Tuấn tiệm điện thoại dán cường lực miễn phí cho ông Bảy; ông khen nguyên tuần.','Anh Tuấn at the phone shop gave Ông Bảy a free screen protector. He praised it all week.'],
  ['Tiệm điện thoại Phố Mới mở lớp "chụp ảnh sản phẩm bằng điện thoại" tối thứ năm.','The phone shop runs a Thursday night class: product photos on your phone.'],
  ['Công viên nhỏ cạnh đường phía nam có thêm hai băng ghế, các cụ ra ngồi hóng gió.','The pocket park by the south road gets two benches; the old folks love them.'],
  ['Con nít đạp xe vòng vòng công viên, chú Hai phải thổi còi nhắc chạy chậm.','Kids race bikes round the pocket park; Chú Hai blows his whistle.'],
  ['Anh Khải bán thử bánh flan ăn kèm cà phê, hết veo trước 10 giờ.','Khải\'s café tries flan with coffee. Gone before 10.'],
  ['Xe bánh mì dời qua góc đại lộ, khách quen vẫn lần ra.','The bánh mì cart moved to the avenue corner. Regulars still found it.'],
  ['Bà Tám tập dưỡng sinh ngoài bãi biển mỗi sáng, rủ thêm được năm người.','Bà Tám does morning exercises on the beach and has recruited five more.'],
  ['Chó Đốm phát hiện ở cây xăng có người cho ăn, giờ ngày nào cũng ghé.','Đốm the dog found someone at the petrol station who feeds him. Daily visits now.'],
  ['Con mèo nhà bên ngủ trên nóc cây ATM, chú bảo vệ hổng nỡ đuổi.','The neighbour\'s cat naps on top of the ATM; the guard can\'t bring himself to shoo it.'],
  ['Ông Bảy đề nghị bưu cục bán thêm báo. Chị Thu: "Để chị tính."','Ông Bảy asks the post office to sell newspapers. Chị Thu: "I\'ll think about it."'],
  ['Một shipper rớt kiện hàng giữa đại lộ, ba người dừng xe lượm giùm.','A courier dropped a parcel on the avenue; three riders stopped to pick it up.'],
  ['Tiện Lợi 24h đặt thùng gom ve chai, tiền bán góp vô quỹ khuyến học của xóm.','The 24h mart puts out a recycling bin; the money goes to the local study fund.'],
  ['Chung cư cúp nước nửa ngày, nguyên tầng mười xuống cây xăng xin nước rửa mặt.','The apartments lost water for half a day; the tenth floor washed up at the petrol station.'],
  ['Cuối tuần bãi biển đông vui, mấy chị bán ốc luộc hết hàng trước 6 giờ chiều.','Busy beach weekend: the boiled-snail sellers were sold out before 6.'],
  ['Chị Út mở lớp gói quà miễn phí ở sảnh chung cư, ai cũng ôm hộp về tập.','Chị Út teaches gift-wrapping for free in the apartment lobby. Everyone takes a box home to practise.'],
  ['Đường phía nam mới trải nhựa lại, xe chạy êm ru.','The south road is freshly paved. Bikes glide.'],
  ['Đèn đường Phố Mới giờ sáng tới sáng, đi bộ ban đêm an tâm hơn.','New Town\'s streetlights now stay on till dawn; night walks feel safer.'],
  ['Hai bà hàng xóm cãi nhau ai nhận nhầm kiện hàng. Mở ra thì là của người thứ ba.','Two neighbours argued over a misdelivered parcel. It belonged to a third.']],
 ask:[
  [['Hỏi: Khách đòi "bớt chút xíu" khi giá đã sát?','Đáp: Tặng món quà nhỏ thay vì giảm giá. Giá giữ được, khách vẫn vui.'],['Q: Buyers want "a little off" when the price is already rock bottom?','A: Add a small gift instead. The price holds and the buyer\'s still happy.']],
  [['Hỏi: Nên đăng nhiều sản phẩm hay ít mà kỹ?','Đáp: Ít mà kỹ. Mười trang đủ ảnh, size, chất liệu hơn năm chục trang sơ sài.'],['Q: Many listings, or a few good ones?','A: A few good ones. Ten pages with photos, sizes and materials beat fifty thin ones.']],
  [['Hỏi: Hàng bị hoàn vì khách không nghe máy?','Đáp: Hỏi giờ nhận, nhắn trước khi giao. Đơn thu hộ giá trị lớn thì xin cọc.'],['Q: Parcels come back because buyers don\'t pick up the phone?','A: Ask for a delivery time and message before it goes out. Take a deposit on big COD orders.']],
  [['Hỏi: Chạy quảng cáo bao nhiêu là đủ?','Đáp: Bắt đầu nhỏ, xem lãi sau phí từng tuần. Có lãi thì tăng dần, lỗ thì sửa trang trước.'],['Q: How much should I spend on ads?','A: Start small and check profit after fees weekly. Scale up when it pays; fix the listing when it doesn\'t.']],
  [['Hỏi: Bị đánh giá 1 sao vô lý?','Đáp: Trả lời lịch sự, nói đúng sự thật, mời khách nhắn riêng. Người đọc sau tự hiểu.'],['Q: An unfair one-star review?','A: Reply politely, stick to the facts, invite them to message you. Later readers will get it.']],
  [['Hỏi: Có nên live khi chưa ai coi?','Đáp: Nên. Mười người coi đều mỗi tối quý hơn trăm người ghé một lần.'],['Q: Is it worth going live with no viewers?','A: Yes. Ten regulars every night beat a hundred who drop in once.']],
  [['Hỏi: Mùa mưa gói sao cho khỏi ướt?','Đáp: Túi ni lông bên trong, hộp bên ngoài, dán kín mép. Ghi "tránh nước" cho shipper.'],['Q: How do I keep parcels dry in the rainy season?','A: Plastic bag inside, box outside, tape every edge. Write "keep dry" for the courier.'],RAIN],
  [['Hỏi: Nhập nhiều cho được giá sỉ tốt hơn?','Đáp: Chỉ khi chắc bán được. Hàng tồn là tiền nằm ngủ, còn chật nhà.'],['Q: Should I buy more stock for a better wholesale price?','A: Only if you\'re sure it sells. Unsold stock is money asleep, and it takes up room.']],
  [['Hỏi: Khách hỏi một câu tới ba lần?','Đáp: Đưa câu trả lời vô mô tả và ảnh. Khách hỏi nhiều là trang đang thiếu.'],['Q: Buyers keep asking the same question?','A: Put the answer in the listing and the photos. Repeat questions mean the page is missing something.']],
  [['Hỏi: Khách gần nhà cần giao gấp, có nên chạy?','Đáp: Kịp thì nên. Khách gần mà vui sẽ kể cho cả chung cư nghe.'],['Q: A buyer nearby needs it urgently. Should I ride over?','A: If you can make it, yes. A happy neighbour tells the whole building.']],
  [['Hỏi: Tự mang hàng ra bưu cục được lợi gì?','Đáp: Hàng đi sớm, khỏi lo shipper tới trễ, lại có biên nhận làm bằng chứng.'],['Q: Why take parcels to the post office myself?','A: They leave sooner, you don\'t wait on a late courier, and you get a receipt as proof.']],
  [['Hỏi: Đặt tên shop sao cho dễ nhớ?','Đáp: Ngắn, đọc to lên không vấp, và đừng na ná tên shop lớn.'],['Q: How do I pick a shop name people remember?','A: Short, easy to say out loud, and not a near-copy of a big shop.']],
  [['Hỏi: Giảm sâu để có đánh giá đầu tiên?','Đáp: Giảm vừa phải và gói thật kỹ. Đánh giá thật từ trải nghiệm tốt bền hơn.'],['Q: Should I slash prices to get my first reviews?','A: A modest discount and great packing. Honest reviews from a good experience last longer.']],
  [['Hỏi: Một mình ôm hết, mệt quá?','Đáp: Giao bớt một việc trước, thường là gói hàng. Phần chăm khách thì giữ cho mình.'],['Q: Doing everything alone is exhausting. Help?','A: Hand off one job first, usually packing. Keep looking after buyers for yourself.']],
  [['Hỏi: Đang giao thì xe hết xăng?','Đáp: Đầu tuần đổ đầy bình. Cây xăng Phố Mới mở cả ngày, ghé tiện đường.'],['Q: Ran out of fuel mid-delivery?','A: Fill up at the start of the week. The New Town station is open all day and on the way.']]],
 ads:[
  ['CẦN: người mẫu tay cầm sản phẩm, móng gọn gàng. Trả bằng trà sữa. Gặp Linh.','WANTED: hand model to hold products, tidy nails. Paid in milk tea. Ask Linh.'],
  ['BÁN: thùng carton cũ còn tốt, lấy nhiều bớt giá. Hỏi chị Thu ở bưu cục.','FOR SALE: used boxes in good shape, cheaper in bulk. Ask Chị Thu at the post office.'],
  ['NHẬN: sửa xe máy tận nơi trong xóm, gọi là tới. Anh Lâm.','SERVICE: motorbike repairs in the neighbourhood, I come to you. Ask Lâm.'],
  ['TÌM: bạn live chung, nói nhiều không ngại, chia tiền bo.','LOOKING FOR: a live co-host. Chatty, not shy. Tips shared.'],
  ['CHO THUÊ: góc kệ trưng bày ở Tiện Lợi 24h, hợp đồ handmade.','FOR RENT: a shelf corner at the 24h mart, perfect for handmade goods.'],
  ['MẤT: một chiếc dép xanh ở bãi biển. Ai thấy cho bé Na xin lại.','LOST: one blue flip-flop at the beach. Little Na would like it back.'],
  ['CẦN: shipper chạy giờ tan tầm, rành đường tắt quanh đại lộ.','WANTED: rush-hour rider who knows the shortcuts round the avenue.'],
  ['DẠY: tiếng Anh cho người bán hàng, tối thứ ba ở sảnh chung cư.','LESSONS: English for sellers, Tuesday nights in the apartment lobby.'],
  ['BÁN: đèn ring live, mới xài 3 lần, chủ đổi nghề.','FOR SALE: ring light for lives, used 3 times, owner changed careers.'],
  ['TÌM: người nhận giùm hàng ban ngày. Chú Hai bảo vệ nói "hết chỗ rồi".','WANTED: someone to take in parcels by day. Chú Hai the guard says he\'s full.'],
  ['NHẬN: viết mô tả sản phẩm song ngữ Việt–Anh, giá mềm.','SERVICE: bilingual product descriptions, Vietnamese–English, fair rates.'],
  ['CHO: mèo con ba tháng, đi vệ sinh đúng chỗ, mê hộp carton.','FREE: three-month-old kitten, litter-trained, obsessed with boxes.'],
  ['CẦN: người gói quà Tết, tay khéo, chịu ngồi lâu.','WANTED: gift-wrappers for Tết. Neat hands, patient.',[12,1,2]],
  ['BÁN: xe đạp cũ có giỏ, chở hàng ra bưu cục ngon lành.','FOR SALE: old bicycle with a basket, great for post office runs.'],
  ['NHẶT ĐƯỢC: cuộn băng keo bỏ quên ở quầy Tiện Lợi 24h. Minh phải hông?','FOUND: a roll of tape left at the 24h mart counter. Minh, is it yours?'],
  ['NHẬN: chụp ảnh sản phẩm ngoài trời ở công viên nhỏ, nắng sớm đẹp nhất.','SERVICE: outdoor product photos in the pocket park. Best in morning sun.'],
  ['CẦN: bạn tập thể dục sáng với bà Tám. Hổng cần giỏi, chỉ cần dậy sớm.','WANTED: morning exercise buddies for Bà Tám. No skill needed, just get up early.'],
  ['BÁN: cân điện tử nhỏ, chính xác tới từng gram. Hỏi ở tiệm điện thoại.','FOR SALE: small digital scale, accurate to the gram. Ask at the phone shop.'],
  ['TÌM: thủ môn cho đội banh chiều chủ nhật ngoài bãi biển.','WANTED: a goalkeeper for Sunday afternoon beach football.'],
  ['CHO THUÊ: chỗ gửi xe máy qua đêm gần chung cư, có mái che.','FOR RENT: covered overnight motorbike parking near the apartments.']]
}}
// Lead-story templates: {ok(c)} says when it fits this month, {f(c,vi)} returns [headline, sub].
function _bcpLeads(){const M=v=>money(Math.abs(v)),N=v=>fmtN(v);return[
 {ok:c=>c.good,f:(c,vi)=>vi?[`${c.shop} lãi ${M(c.p)}, hàng xóm bắt đầu hỏi bí quyết`,`${N(c.s)} đơn trong tháng. Chủ shop chỉ cười: "Gói kỹ thôi mà."`]:[`${c.shop} makes ${M(c.p)}; the neighbours want the secret`,`${N(c.s)} orders this month. The owner just smiles: "I pack carefully, that's all."`]},
 {ok:c=>c.good&&c.streak>=3,f:(c,vi)=>vi?[`${c.shop} có lãi ${c.streak} tháng liền`,`Dân bán hàng trong hẻm gọi là "shop hổng biết lỗ". Chủ shop gõ gỗ ba cái.`]:[`${c.shop}: ${c.streak} profitable months in a row`,`Alley sellers call it "the shop that can't lose". The owner knocks on wood three times.`]},
 {ok:c=>c.rank>0&&c.rank<=10,f:(c,vi)=>vi?[`${c.shop} lọt top ${c.rank} ngành hàng`,`${N(c.s)} đơn, ${c.good?'lãi '+M(c.p):'dù chưa có lãi'}. Bà con nói: "Thấy chưa, shop nhỏ cũng lên được."`]:[`${c.shop} breaks into the category top ${c.rank}`,`${N(c.s)} orders${c.good?', '+M(c.p)+' profit':', not yet in profit'}. The lane says: "See? Small shops can do it."`]},
 {ok:c=>c.rank>10,f:(c,vi)=>vi?[`${c.shop} đứng hạng #${c.rank}: đường còn dài nhưng đang đi`,`${N(c.s)} đơn tháng qua. Chuyên gia quán cà phê khuyên: ảnh đẹp, trả lời lẹ, đừng nóng.`]:[`${c.shop} at #${c.rank}: a long road, but moving`,`${N(c.s)} orders last month. Café-table experts advise: good photos, quick replies, stay calm.`]},
 {ok:c=>c.prev&&c.prev.sold>0&&c.s>=c.prev.sold*1.1,f:(c,vi)=>{const u=Math.round((c.s/c.prev.sold-1)*100);return vi?[`Đơn của ${c.shop} tăng ${u}% so với tháng trước`,`Từ ${N(c.prev.sold)} lên ${N(c.s)} đơn. Chú Hai bảo vệ chung cư xác nhận: "Kiện hàng nhiều thấy rõ."`]:[`${c.shop} orders up ${u}% on last month`,`From ${N(c.prev.sold)} to ${N(c.s)}. Chú Hai, the apartment guard, confirms: "Way more parcels."`]}},
 {ok:c=>c.prev&&c.prev.sold>0&&c.s>0&&c.s<c.prev.sold*.9,f:(c,vi)=>vi?[`${c.shop} chậm lại: ${N(c.s)} đơn, ít hơn tháng trước`,`Chủ shop nói tháng này sẽ khác. Cả xóm tin vậy, ít nhất là ông Bảy.`]:[`${c.shop} slows down: ${N(c.s)} orders, fewer than last month`,`The owner says this month will be different. The lane believes it. Ông Bảy does, anyway.`]},
 {ok:c=>!c.good&&c.s>0,f:(c,vi)=>vi?[`Lỗ ${M(c.p)}, ${c.shop} quyết không bỏ cuộc`,`${N(c.s)} đơn mà lãi chưa về. Hàng xóm mang cơm qua, khuyên xem lại phí và quảng cáo.`]:[`Down ${M(c.p)}, ${c.shop} refuses to quit`,`${N(c.s)} orders and no profit yet. Neighbours bring dinner and say: check fees and ads.`]},
 {ok:c=>c.s===0,f:(c,vi)=>vi?[`${c.shop} vắng đơn, chủ shop ngồi lau kệ`,`Tháng qua chưa có đơn nào. Báo gửi lời động viên: ai cũng có tháng đầu tiên.`]:[`A quiet month at ${c.shop}; the owner dusts the shelves`,`No orders last month. The paper sends its support: everyone has a first month.`]},
 {ok:c=>!!c.camp,f:(c,vi)=>vi?[`Sale ${c.camp} tới rồi, ${c.shop} xắn tay áo`,`Tháng trước ${N(c.s)} đơn. Chị Thu ở bưu cục dặn: "Xếp hộp sẵn đi, đừng để dồn."`]:[`The ${c.camp} sale is here; ${c.shop} rolls up its sleeves`,`${N(c.s)} orders last month. Chị Thu at the post office says: "Fold your boxes now, don't leave it."`]},
 {ok:c=>c.good&&c.wins===1,f:(c,vi)=>vi?[`${c.shop} có lãi lần đầu tiên!`,`Lãi ${M(c.p)} từ ${N(c.s)} đơn. Cả xóm hay tin, Tiện Lợi 24h hết sạch cà phê đá.`]:[`${c.shop} makes its first profit!`,`${M(c.p)} from ${N(c.s)} orders. Word spreads and the 24h mart runs out of iced coffee.`]},
 {ok:c=>c.good&&c.s>0,f:(c,vi)=>vi?[`Phố Mới xôn xao: ${c.shop} bán ${N(c.s)} đơn`,`Từ bưu cục tới cây xăng ai cũng biết shop nhỏ này. Lãi ${M(c.p)}, chưa giàu mà vui.`]:[`New Town is talking: ${c.shop} sells ${N(c.s)} orders`,`From the post office to the petrol station, everyone knows this little shop. ${M(c.p)} profit: not rich, but happy.`]},
 {ok:()=>true,f:(c,vi)=>vi?[`${c.shop}: nhìn lại một tháng`,`${N(c.s)} đơn, ${c.good?'lãi':'lỗ'} ${M(c.p)}. Ông Bảy chấm điểm: "Tạm được, ráng thêm."`]:[`${c.shop}: a month in review`,`${N(c.s)} orders, ${c.good?'profit':'loss'} ${M(c.p)}. Ông Bảy's verdict: "Not bad. Keep at it."`]}]}
{const _pd=paperData;paperData=function(){const d=_pd.apply(this,arguments);try{
  const vi=LANG==='vi',L=vi?0:1,m=G.month,nc=cal(),B=paperData.B||(paperData.B=_bcpData()),
   fit=a=>a.filter(x=>!x[2]||x[2].includes(nc)),
   pick=(a,k)=>a[Math.floor(hsh('bcp'+k,m)*a.length)%a.length],
   pick2=(a,k)=>{const n=a.length,i=Math.floor(hsh('bcp'+k+'1',m)*n)%n;if(n<2)return[a[i],a[i]];const j=(i+1+Math.floor(hsh('bcp'+k+'2',m)*(n-1))%(n-1))%n;return[a[i],a[j]]};
  // platform news: keep the sale notice when there is one
  const mk=fit(B.mk).map(x=>x[L]).concat(CAMP[nc]?d.mk.slice(1):d.mk);
  if(CAMP[nc])d.mk=[d.mk[0],pick(mk,'mk')];else d.mk=pick2(mk,'mk');
  // neighbourhood: keep a story from last month's people events, if any
  const hood=fit(B.hood).map(x=>x[L]).concat(d.hood);let story=null;
  if(S.pmLog){const last=S.pmLog.filter(x=>x.m===m-1).slice(-1)[0];if(last&&['T7','F5','S8','K1'].includes(last.id))story=d.hood[0]}
  if(story)d.hood=[story,pick(hood.filter(x=>x!==story),'hd')];else d.hood=pick2(hood,'hd');
  // seller Q&A and classifieds
  d.ask=pick(fit(B.ask).map(x=>x[L]).concat([d.ask]),'ask');
  d.ads=pick2(fit(B.ads).map(x=>x[L]).concat(d.ads),'ads');
  // lead story: react to last month
  const hs=G.hist||[],h=hs[hs.length-1]||{sold:0,profit:0};let streak=0;for(let i=hs.length-1;i>=0&&hs[i].profit>0;i--)streak++;
  const c={shop:S.name||(vi?'Shop của bạn':'Your shop'),s:h.sold||0,p:h.profit||0,good:(h.profit||0)>=0,prev:hs[hs.length-2]||null,
   rank:((S.perfH||{})[m-1]||{}).rank||0,wins:hs.filter(x=>x.profit>0).length,streak,camp:CAMP[nc]?CAMP[nc][0]:''};
  const ls=_bcpLeads().filter(t=>t.ok(c)),k=Math.floor(hsh('bcplead',m)*(ls.length+1))%(ls.length+1);
  if(k<ls.length)d.lead=ls[k].f(c,vi); // k===ls.length keeps the original lead
 }catch(e){console.error(e)}return d}}
