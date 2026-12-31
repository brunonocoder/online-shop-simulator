// ===== v3.0 people moments: selling means working with people =====
// 40 short weekly scenes (content drafted with Gemini from commonly reported seller experiences, edited for the game).
// At most one per in-game day, after the first time slot. Each choice has a cost; some have a consequence next week.
const pmH=k=>(S.hearts[k]||0),pmL=()=>LOs()||{arr:0,ex:[],can:0},pmQ=()=>{const L=LOs();return L?Math.max(0,L.arr-(L.ship||0)):0};
const pmRain=()=>wkWx().rain,pmStorm=()=>wkWx().storm,pmSale=()=>{const c=cal(),sd=saleDay(c);return!!sd&&weekOfDay(sd)===WK()};
const pmTet=(a,b)=>{const c=cal(),f=(WK()-1)/WPM();const wTo=c===1?(1-f)*4+1:c===12?(1-f)*4+5:c===2?0:99;return wTo>=a&&wTo<=b}; // weeks to Tết (≈ early Feb)
const pmCat=k=>G.prods.some(p=>PROD[p.key]&&PROD[p.key].cat===k);
const pmAfterSale=()=>{const p=moy(G.month-1);return!!CAMP[p]&&WK()===1};
const PMN={tu:{vi:'Cô Tư',en:'Aunt Tư'},duy:{vi:'Duy',en:'Duy'},roomie:{vi:'Bạn cùng phòng của Minh',en:'Minh\'s roommate'},koc:{vi:'Bạn KOC',en:'A creator'}};
const PM=[
// ---------- Tùng, the courier ----------
{id:'T1',who:'tung',when:()=>pmRain()&&tierOf()===0&&pmQ()>=10,
 vi:['Anh Tùng gọi từ đầu hẻm: "Mưa ngập lút bánh rồi em, anh chạy vô sợ chết máy, ướt hết hàng. Em trùm áo mưa khiêng ra đầu đường giùm anh nha, hông thì anh dời qua mai."'],
 en:['Tùng calls from the main road: "The alley\'s flooded past my wheels. If my bike stalls in there every parcel gets soaked. Can you carry yours out to the street? Otherwise pickup moves to tomorrow."'],
 ch:[{vi:'Trùm áo mưa khiêng ra (1 ô)',en:'Carry them out in the rain (1 slot)',fx:{slot:1,h:{tung:1},ev:'hand'},after:{vi:'Ướt như chuột lột, nhưng hàng đi kịp. Anh Tùng: "Bữa sau mưa anh ghé hẻm em trước!"',en:'Soaked to the skin, but everything ships on time. Tùng: "Next time it rains I\'ll do your alley first!"'}},
     {vi:'Thuê xe ôm chở ra (₫40k)',en:'Pay a bike taxi to ferry them (₫40k)',fx:{cash:-40000}},
     {vi:'Thôi, để mai lấy',en:'Leave it for tomorrow',fx:{miss:.15},next:{vi:'Vài khách sốt ruột huỷ đơn, có người chấm 3★ "giao chậm".',en:'A few impatient buyers cancel, one leaves a 3★ "slow delivery" review.',fx:{rating:-1}}}]},
{id:'T2',who:'tung',when:()=>(pmSale()||pmRain())&&pmH('tung')<2&&pmQ()>=15,
 vi:['Tới giờ chốt mà chưa thấy xe, app hiện: "Lấy hàng thất bại: người bán hẹn lại." Anh Tùng nhắn: "Kho quá tải, anh chạy hông kịp nên bấm hẹn lại cho khỏi bị trừ thưởng. Thông cảm anh bữa nay nghen!"'],
 en:['Cut-off passes with no pickup and the app says "Pickup failed: seller rescheduled." Tùng texts: "The depot is swamped, I couldn\'t finish so I tapped \'seller rescheduled\' so they won\'t dock my pay. Help me out just this once?"'],
 ch:[{vi:'Cho qua, giữ thưởng cho anh',en:'Let it slide, protect his bonus',fx:{h:{tung:1},miss:.2,noPick:1}},
     {vi:'Khiếu nại kèm ảnh hàng chờ có giờ (1 ô)',en:'Report it with timestamped photos (1 slot)',fx:{slot:1,h:{tung:-1},ev:'call',waive:1},after:{vi:'Sàn ghi nhận lỗi bên vận chuyển. Anh Tùng hơi lạnh nhạt mấy tuần.',en:'The platform logs it as a courier fault. Tùng is a bit stiff with you for a while.'}},
     {vi:'Tự chở ra bưu cục tối nay (1 ô, ₫25k)',en:'Drive them to the drop-off point tonight (1 slot, ₫25k)',fx:{slot:1,cash:-25000,ev:'hand'}}]},
{id:'T3',who:'tung',when:()=>S.stormLast&&wkIdx()-S.stormLast<=2&&pmL().arr>=15,
 vi:['Anh Tùng đem trả mấy kiện hoàn móp góc: "Bão tan mấy bữa rồi mà kho miền Trung còn ứ như núi. Gửi tỉnh đó tuần này coi chừng nằm kho cả tuần, khách hông nhận là hoàn về nát hộp."'],
 en:['Tùng drops off a few dented returns: "The storm passed days ago but the central hubs are still buried. Anything you send there this week could sit for days, and if buyers give up the boxes come back crushed."'],
 ch:[{vi:'Bọc màng chống nước, nhắn khách trước (1 ô, ₫60k)',en:'Waterproof-wrap and message buyers first (1 slot, ₫60k)',fx:{slot:1,cash:-60000,rr:-.04}},
     {vi:'Tạm tắt COD và quảng cáo vùng bão',en:'Pause COD and ads for storm areas',fx:{org:-.15,rr:-.05}},
     {vi:'Gửi bình thường, mong sàn miễn phạt',en:'Ship as normal and hope for a waiver',fx:{},next:{vi:'Hàng ẩm, hộp móp: vài khách hoàn hàng và chấm 2★ "giao chậm" dù sàn đã miễn điểm phạt.',en:'Damp, dented boxes: a few buyers return them and leave 2★ "slow delivery" reviews, even though the platform waived the points.',fx:{rating:-2,rr:.05}}}]},
{id:'T4',who:'tung',when:()=>pmH('tung')>=2&&pmL().arr>=20,
 vi:['Anh Tùng lật xấp vận đơn rồi chỉ một phiếu: "Khoan gói đơn này nha em. Số đuôi 89 bên quận 7, tuần nào cũng đặt năm bảy shop rồi tắt máy hông nhận. Anh chạy hụt ba lần rồi."'],
 en:['Tùng flips through your labels and taps one: "Hold up on this one. The number ending in 89 in District 7 orders from six shops a week and never answers at the gate. They\'ve stood me up three times."'],
 ch:[{vi:'Gọi xin khách chuyển khoản trước (1 ô)',en:'Call and ask for prepayment (1 slot)',fx:{slot:1,h:{tung:1}},after:{vi:'Khách cúp máy rồi tự huỷ. Đơn ảo lọc sạch, không dính tỉ lệ huỷ.',en:'They hang up and cancel themselves. A fake order filtered out, nothing on your cancel rate.'}},
     {vi:'Tự huỷ đơn luôn',en:'Cancel it yourself',fx:{cancel:1}},
     {vi:'Vẫn gửi, biết đâu lần này nhận',en:'Ship it anyway, maybe this time',fx:{},next:{vi:'Đơn bom thật: mất ₫32k phí ship hai chiều, hộp móp.',en:'It was a fake: ₫32k two-way shipping lost and a dented box.',fx:{cash:-32000}}}]},
{id:'T5',who:'tung',when:()=>G.month>=3&&pmL().arr>=30,
 vi:['Anh Tùng chìa biên nhận đỏ: "Trạm mới gắn máy đo kích thước. Hộp em chèn mút phồng ra 2 phân, máy nhảy qua hàng cồng kềnh, mỗi đơn bị trừ thêm ₫12k đó."'],
 en:['Tùng shows you a red surcharge alert: "The depot has an automatic size scanner now. Your padded boxes bulge 2 cm, so they count as oversized: ₫12k extra per parcel."'],
 ch:[{vi:'Đặt thùng cắt sẵn vừa khít (₫350k)',en:'Order snug die-cut cartons (₫350k)',fx:{cash:-350000,flag:'snugBox'},after:{vi:'Hộp gọn gàng, khách khen mở hộp đẹp. Hết bị trừ phí cồng kềnh.',en:'Neat boxes, buyers love the unboxing. No more oversize charges.'}},
     {vi:'Gói lại cho gọn tay (1 ô)',en:'Re-pack today\'s batch tighter (1 slot)',fx:{slot:1}},
     {vi:'Chịu phí tuần này',en:'Eat the surcharge this week',fx:{cashPerOrder:-12000}}]},
{id:'T6',who:'tung',when:()=>pmTet(1,3)&&pmQ()>=20,
 vi:['Anh Tùng thở hồng hộc: "Tuyến liên tỉnh sắp ngưng nhận đơn thường nghỉ Tết rồi, tài xế về quê gần hết. Nửa bao hàng em hông kịp lên xe tải, muốn tới trước giao thừa phải chuyển qua luồng nhanh."'],
 en:['Tùng, out of breath: "Inter-province trucks stop taking standard parcels for Tết soon, half the drivers have gone home. Half your orders won\'t make the truck unless we move them to priority."'],
 ch:[{vi:'Bù tiền luồng nhanh cho kịp Tết (₫220k)',en:'Pay the priority fee so gifts arrive before Tết (₫220k)',fx:{cash:-220000,rating:2}},
     {vi:'Nhắn khách tỉnh hỏi giao sau Tết hay huỷ (1 ô)',en:'Ask out-of-town buyers: after Tết, or cancel? (1 slot)',fx:{slot:1,org:-.05}},
     {vi:'Để luồng thường',en:'Leave them on the standard truck',fx:{},next:{vi:'Hàng kẹt kho qua Tết, khách hết cần quà Tết nên bom hàng hàng loạt.',en:'Parcels sat in the depot over Tết. Buyers no longer need the gifts and refuse them in bulk.',fx:{rr:.08,rating:-2}}}]},
{id:'T7',who:'tung',when:()=>pmSale()&&pmH('tung')>=2,
 vi:['Trưa ngày sale, anh Tùng dắt bộ chiếc xe đầy hàng ngang nhà: "Chở nặng sập ổ gà gãy phuộc rồi em ơi. Tiệm sửa giam tới tối mà trên xe còn nguyên bao hàng của em."'],
 en:['Midday on sale day, Tùng pushes his loaded bike past your door: "Hit a pothole and snapped the rear shock. The shop needs it till tonight and your whole sack is still on the rack."'],
 ch:[{vi:'Cho anh mượn xe máy của mình',en:'Lend him your motorbike',fx:{h:{tung:2},flag:'tungLoyal'},after:{vi:'Anh Tùng nhớ ơn dữ lắm. Từ giờ ngày đông anh ghé sớm, lấy thêm được nhiều đơn.',en:'Tùng never forgets this. From now on he comes early on busy days and takes more parcels.'}},
     {vi:'Tự chở bao hàng của shop ra kho (1 ô)',en:'Ride your own sack to the depot (1 slot)',fx:{slot:1,h:{tung:1}}},
     {vi:'Chờ hãng gửi tài xế khác',en:'Wait for a relief driver',fx:{miss:.25}}]},
{id:'T8',who:'tung',when:()=>pmH('tung')>=4&&S.flags.sau1!==undefined,
 vi:['Anh Tùng ghé uống ly trà đá: "Chiều nay anh chạy xe trống từ chợ sỉ về ngang đây. Em lấy thêm vài thùng bên bà Sáu hông? Nhắn bả đóng sẵn, anh chở tới cửa cho."'],
 en:['Tùng stops for iced tea: "My afternoon route comes back empty past the wholesale market. Want a few cartons from Mrs Sáu? Text her to tape them up and I\'ll bring them to your door."'],
 ch:[{vi:'Nhờ chở 100 cái, gửi anh ₫30k cà phê',en:'Ask for 100 units, tip ₫30k for coffee',fx:{buy:100,cash:-30000}},
     {vi:'Nhờ chở hẳn 250 cái',en:'Ask him to haul 250 units',fx:{buy:250,h:{tung:-1}},after:{vi:'Xe anh Tùng oằn cả lốp. Lần sau chắc anh ngại chở giùm.',en:'His tyres groan under the load. He might not offer again.'}},
     {vi:'Cảm ơn, tuần này kẹt tiền',en:'Thanks, cash is tight this week',fx:{}}]},
// ---------- Bà Sáu, the wholesale stall ----------
{id:'S1',who:'sau',when:()=>pmTet(4,7),
 vi:['Bà Sáu bấm máy tính, chép miệng: "Tuần sau xưởng ngưng ra lô mới, cước xe tải lên vùn vụt. Lô này bà giữ giá cũ cho con bữa chót, tuần tới mỗi hộp nhích 12% đó. Ôm luôn hông?"'],
 en:['Mrs Sáu taps her calculator: "Factories stop new batches next week and truck freight is climbing. Today\'s the last day at the old price. Next week every unit is 12% more. Lock in a big lot?"'],
 ch:[{vi:'Ôm 250 cái giá cũ',en:'Stock up 250 units at the old price',fx:{buy:250}},
     {vi:'Đặt cọc ₫3tr giữ 150 cái',en:'Put down ₫3M to reserve 150',fx:{buy:150,costUp:.04}},
     {vi:'Lấy lẻ như thường',en:'Keep buying week to week',fx:{costUp:.12}}]},
{id:'S2',who:'sau',when:()=>tierOf()>=1||G.month>=6,
 vi:['Bà Sáu xé tờ giấy tay màu hồng: "Chợ này xưa giờ ghi giấy tay cho lẹ. Con muốn hoá đơn thuế đàng hoàng từ nhà phân phối thì cộng 8% giá nhập, mai mới có giấy."'],
 en:['Mrs Sáu tears off a pink handwritten slip: "Around here we\'ve always used slips. If you want a proper tax invoice from the distributor it\'s 8% more and the papers come tomorrow."'],
 ch:[{vi:'Lấy hoá đơn đầy đủ (+8% giá nhập)',en:'Pay 8% more for full invoices',fx:{costUp:.08,ev:'inv',flag:'invoiced'},after:{vi:'Giấy tờ nguồn hàng rõ ràng. Sàn kiểm tra là có cái đưa.',en:'Clean source papers. If the platform checks, you\'re covered.'}},
     {vi:'Lấy giấy tay cho rẻ',en:'Take the cheap handwritten slip',fx:{}},
     {vi:'Chia đôi: 50 cái có hoá đơn',en:'Split it: 50 units invoiced',fx:{costUp:.025,ev:'inv'}}]},
{id:'S3',who:'sau',when:()=>pmH('sau')>=2&&(G.ev[G.month]||mktOf(G.month)==='viral'),
 vi:['Bà Sáu kéo bạn ra sau đống thùng, nói nhỏ: "Món này tự dưng lên xu hướng, sáng giờ năm sáu mối tới giành, trả hơn 10 ngàn một hộp. Nhỏ Vy cũng mới gọi. Bà thương con nên chừa hai thùng cuối."'],
 en:['Mrs Sáu pulls you behind the cartons: "This went viral overnight. Six sellers came fighting over it at ₫10k extra a box, and Vy just called too. I saved the last two cases for you."'],
 ch:[{vi:'Lấy cả hai thùng (+5% giá)',en:'Take both cases (+5%)',fx:{buy:120,costUp:.05,h:{sau:1},org:.08}},
     {vi:'Chia một thùng cho Vy',en:'Split one case with Vy',fx:{buy:60,h:{sau:1,vy:1}},after:{vi:'Tuần sau ở quán cà phê, Vy nhắc chuyện này và không phá giá bạn nữa.',en:'Next week at the café Vy mentions it, and she stops undercutting you.'}},
     {vi:'Thôi, không mua giá cao',en:'Pass, not at that price',fx:{org:-.05}}]},
{id:'S4',who:'sau',when:()=>(pmCat('beauty')||pmCat('pet'))&&!CAMP[cal()]&&G.cash<45e6,
 vi:['Bà Sáu vỗ ba thùng trong góc: "Hàng hãng đàng hoàng mà hạn còn năm tháng, tiệm lớn trả về. Bà xả nửa giá vốn. Con ghi rõ hạn dùng mà bán xả kho là lời, đừng giấu khách là được."'],
 en:['Mrs Sáu pats three cartons: "Genuine stock, only five months to expiry, so the big stores sent it back. Half cost. Label the expiry clearly as a clearance deal and you\'ll do well. Just don\'t hide it."'],
 ch:[{vi:'Mua, ghi rõ "cận date, giảm 25%"',en:'Buy it and label it "near expiry, 25% off"',fx:{buy:80,costUp:-.5,cash:0}},
     {vi:'Mua, bán giá thường, không nói hạn',en:'Buy it and sell at full price, no mention',fx:{buy:80,costUp:-.5},next:{vi:'Khách phát hiện hàng cận date: hoàn hàng, 1★ "hàng cũ", sàn ghi điểm phạt chất lượng.',en:'Buyers spot the expiry: returns, 1★ "old stock" reviews, and quality penalty points.',fx:{rating:-3,rr:.06,pp:['qual',2]}}},
     {vi:'Thôi, chỉ lấy hàng date xa',en:'Skip it, long expiry only',fx:{}}]},
{id:'S5',who:'sau',when:()=>G.month>=4&&G.hist.length>=3,
 vi:['Mở thùng thấy nắp hộp khác màu. Bà Sáu phẩy tay: "À quên dặn, xưởng đổi tem với nắp chống giả mới, ruột y chang. Mà khách mạng đa nghi lắm, con hông chụp hình báo trước là tưởng hàng nhái."'],
 en:['You open a carton and the cap is a different colour. Mrs Sáu waves: "Forgot to say, the factory switched to a new anti-fake cap and label. Same inside. Online buyers get suspicious though, update your photos."'],
 ch:[{vi:'Chụp ảnh "bao bì cũ và mới" (1 ô)',en:'Shoot an "old vs new packaging" photo (1 slot)',fx:{slot:1}},
     {vi:'Xin thông báo của hãng đăng lên',en:'Ask for the factory notice and post it',fx:{cashIf:{lt:['sau',2],v:-50000}}},
     {vi:'Đăng bán luôn, khỏi cập nhật',en:'List it as is',fx:{},next:{vi:'Khách khiếu nại "không giống hình, hàng giả", hoàn hàng hai chiều.',en:'Buyers file "not as pictured, fake" returns.',fx:{rr:.05,rating:-1}}}]},
{id:'S6',who:'sau',when:()=>pmH('sau')>=3&&(G.pending||0)>15e6&&(pmSale()||CAMP[cal()]),
 vi:['Nghe bạn than tiền còn kẹt trên sàn, bà Sáu phẩy tay: "Làm ăn chữ tín là chính. Con đưa nửa tiền mặt thôi, nửa kia bà cho gối đầu tới tuần sau sàn trả tiền, khỏi đi vay nóng."'],
 en:['Hearing your money is stuck in the payout hold, Mrs Sáu waves: "Trust is what matters here. Pay half now, carry the rest till your payout lands next week. No need for loan sharks."'],
 ch:[{vi:'Lấy 150 cái, nợ một nửa',en:'Take 150 units on 50% credit',fx:{buy:150,credit:.5}},
     {vi:'Chỉ mua đủ tiền đang có',en:'Only buy what you can pay for',fx:{}}]},
{id:'S7',who:'sau',when:()=>!S.d.qc&&G.prods.some(p=>p.stock>=100)&&G.month>=2,
 vi:['Về nhà rạch thùng mới tá hoả: lớp dưới thấm nước mưa, rách tem 14 hộp. Đem ra chợ, bà Sáu nhăn trán: "Hồi sáng con hông kiểm liền, đem về nhà rồi mới nói bà cũng khó với xưởng lắm…"'],
 en:['At home you find the bottom layer water-stained: 14 boxes with peeling labels. Back at the stall Mrs Sáu frowns: "You didn\'t check them here this morning. Bringing them back now puts me in a tough spot…"'],
 ch:[{vi:'Thương lượng chia đôi thiệt hại',en:'Calmly split the loss 50/50',fx:{stock:-7}},
     {vi:'Đòi đổi đủ 14 hộp',en:'Demand all 14 replaced',fx:{h:{sau:-1}}},
     {vi:'Chịu lỗ, bán xả "hộp móp"',en:'Absorb it, sell them as dented-box deals',fx:{cash:-400000,rating:1}}]},
{id:'S8',who:'sau',when:()=>pmH('sau')>=3&&tierOf()>=1,
 vi:['Bà Sáu rót trà, thở dài: "Thằng cháu nội bà mới ra trường, cứ xúi bà mở gian hàng trên mạng bán lẻ thẳng cho khách. Bà nói vậy là thất đức với mối quen như con. Con rành, nói giùm bà coi?"'],
 en:['Mrs Sáu pours tea: "My grandson just graduated and keeps pushing me to sell retail online at wholesale prices. I told him that\'s not fair to regulars like you. You know that world, what should I tell him?"'],
 ch:[{vi:'Ngồi cà phê chỉ bảng phí, quảng cáo, hoàn hàng (1 ô)',en:'Show him your fees, ads and returns over coffee (1 slot)',fx:{slot:1,costUp:-.03},after:{vi:'Cậu cháu hiểu bán lẻ không dễ ăn, quay qua số hoá kho sỉ cho bà. Giá nhập giảm 3%.',en:'He sees retail isn\'t free money and digitises her wholesale stock instead. Your cost drops 3%.'}},
     {vi:'Thuê cậu cháu phụ gom đơn sỉ (₫1,2tr/tháng)',en:'Hire him part-time for bulk orders (₫1.2M/month)',fx:{cash:-1200000,cap:100,h:{sau:1}}},
     {vi:'Bận quá, gạt đi',en:'Brush it off',fx:{},next:{vi:'Gian hàng "Sáu Chợ Sỉ Direct" xuất hiện trên sàn, phá giá cả danh mục 12%.',en:'A "Sáu Market Direct" store appears, cutting category prices by 12%.',fx:{org:-.12,wks:4}}}]},
// ---------- Minh, part-time packer and chat ----------
{id:'M1',who:'minh',when:()=>minhOn()&&!S.flags.minhTrained&&(pmL().lostShown||G.prods.some(p=>p.stock<20)),
 vi:['Minh khoe tỉnh bơ: "Hồi nãy hết hàng mà còn 3 đơn chưa giao, tui lanh trí nhắn khách \'Bấm huỷ đơn giùm shop nha để shop khỏi bị phạt\' rồi đó! Xử lý êm hông?"'],
 en:['Minh grins: "We ran out with three orders still open, so I messaged the buyers: \'Please tap cancel for us so the shop doesn\'t get penalised!\' Smooth, right?"'],
 ch:[{vi:'Sửa tin nhắn, shop tự huỷ, dạy Minh luật chat (1 ô)',en:'Fix the messages, cancel from the shop side, train Minh (1 slot)',fx:{slot:1,cancel:2,flag:'minhTrained'},after:{vi:'Minh hiểu rồi: từ nay hết hàng là xin lỗi và tặng voucher thay thế.',en:'Minh gets it: from now on he apologises and offers a replacement voucher.'}},
     {vi:'Để vậy, mong khách tự huỷ',en:'Leave it and hope they cancel quietly',fx:{pp:['chatCan',2,.85]}},
     {vi:'La Minh, trừ lương',en:'Scold him and dock his pay',fx:{h:{minh:-2},pp:['chatCan',2,.5]}}]},
{id:'M2',who:'minh',when:()=>minhOn()&&!S.flags.minhTpl&&pmH('minh')<3&&pmL().arr>=20,
 vi:['Laptop "tinh" một tiếng, banner đỏ: "Cảnh báo vi phạm quy tắc trò chuyện." Minh tái mặt: "Chết… khách đòi coi clip cận mà khung chat nén mờ quá, tui gõ số điện thoại kêu khách nhắn riêng…"'],
 en:['A red banner on the laptop: "Chat policy warning." Minh goes pale: "Uh oh… the buyer wanted a close-up video and the chat blurred it, so I typed my phone number and told them to message me outside…"'],
 ch:[{vi:'Viết giải trình ngay và làm bài kiểm tra chính sách (1 ô)',en:'Write the explanation now and take the policy quiz (1 slot)',fx:{slot:1,flag:'minhTpl'},after:{vi:'Sàn chỉ nhắc nhở, không ghi điểm. Minh có mẫu trả lời chat soạn sẵn.',en:'Just a warning, no points. Minh gets a saved reply template.'}},
     {vi:'Kệ cái cảnh báo',en:'Ignore the warning',fx:{pp:['chatOff',2,1]}}]},
{id:'M3',who:'minh',when:()=>minhOn()&&pmSale()&&!(G.up&&G.up.printer),
 vi:['Xe anh Tùng vừa đi khuất, Minh cầm tờ phiếu dư, mặt cắt không còn giọt máu: "Chết tui… luống cuống dán lộn phiếu đơn 3 hộp đi Hà Nội qua đơn 1 hộp đi Cần Thơ rồi!"'],
 en:['Right after Tùng leaves, Minh holds up a leftover slip, white as a sheet: "Oh no… I swapped the label for the 3-box Hanoi order onto the 1-box Cần Thơ parcel!"'],
 ch:[{vi:'Nhắn cả hai khách, gửi bù 2 hộp miễn phí (₫35k)',en:'Message both, ship the missing 2 boxes free (₫35k)',fx:{cash:-35000,stock:-2,rating:1,h:{minh:1}}},
     {vi:'Gọi anh Tùng chặn bao hàng (1 ô)',en:'Call Tùng to intercept the sack (1 slot)',fx:{slot:1,ifH:['tung',2]}},
     {vi:'Im lặng, chờ coi',en:'Say nothing and wait',fx:{},next:{vi:'Khách Hà Nội chấm 1★ và mở khiếu nại.',en:'The Hanoi buyer leaves 1★ and opens a dispute.',fx:{rating:-2,rr:.02}}}]},
{id:'M4',who:'minh',when:()=>minhOn()&&G.rating<92&&pmL().arr>=20,
 vi:['Minh gõ phím cạch cạch: "Khách tự đặt lộn phân loại mà chửi shop lừa đảo, chấm 1 sao! Tức quá tui lấy nick shop vô phản hồi chấn chỉnh cho bả quê rồi!"'],
 en:['Minh hammers the keyboard: "They picked the wrong variant themselves and called us scammers with 1 star! I replied from the shop account and put them in their place!"'],
 ch:[{vi:'Sửa thành phản hồi bình tĩnh, kèm ảnh đơn; mua trà sữa cho Minh hạ hoả (₫15k)',en:'Rewrite it calmly with an order screenshot; milk tea for Minh (₫15k)',fx:{cash:-15000}},
     {vi:'Để vậy, khách sai mà',en:'Leave it up, the buyer was wrong',fx:{org:-.04,wks:4}}]},
{id:'M5',who:'minh',when:()=>minhOn()&&[10,12,6].includes(cal()),
 vi:['Minh nhắn kèm icon khóc: "Tuần này trường dồn ba môn thi vấn đáp, chắc tui chỉ gói được nửa số đơn. Hay để tui rủ thằng bạn cùng phòng qua gói thế buổi chiều?"'],
 en:['Minh texts with crying emojis: "Three oral exams this week. I can only pack half my usual load. Want my roommate to cover the afternoons?"'],
 ch:[{vi:'Cho Minh nghỉ ôn thi, mình gói bù',en:'Give Minh time to study, pack the gap yourself',fx:{cap:-60,h:{minh:2}},after:{vi:'Minh cảm động lắm. Sau này Vy rủ qua làm, Minh từ chối liền.',en:'Minh is touched. When Vy tries to poach him later, he says no straight away.'}},
     {vi:'Cho bạn cùng phòng làm thế',en:'Let the untrained roommate fill in',fx:{rr:.015}},
     {vi:'Trừ lương theo buổi nghỉ',en:'Dock his pay for missed shifts',fx:{cash:200000,cap:-125,h:{minh:-1}}}]},
{id:'M6',who:'minh',when:()=>minhOn()&&pmH('minh')>=3&&lastSold()>=150,
 vi:['Minh chở về hai cuộn xốp nổ to đùng: "Đi ngang Tân Bình thấy xưởng bao bì, lấy nguyên cây với lốc 500 hộp rẻ hơn mua lẻ gần một ngàn mỗi đơn! Lấy một mẻ hông?"'],
 en:['Minh pulls up with two huge rolls of bubble wrap: "Found a packaging workshop in Tân Bình. Whole rolls and 500-box bundles cut almost ₫1,000 per order! Grab a batch?"'],
 ch:[{vi:'Mua sỉ ₫1,2tr, bo Minh ₫100k',en:'Buy in bulk for ₫1.2M, tip Minh ₫100k',fx:{cash:-1300000,h:{minh:1},flag:'bulkPack'},after:{vi:'Mỗi đơn rẻ hơn ₫900 tiền đóng gói trong 2 tháng tới.',en:'Packing costs ₫900 less per order for the next two months.'}},
     {vi:'Thôi, mua lẻ từng tuần',en:'Keep buying small packs',fx:{}}]},
{id:'M7',who:'minh',when:()=>minhOn()&&pmAfterSale(),
 vi:['Minh ngồi dựa chồng thùng, ngáp dài: "Hai tuần nay đêm nào cũng gói tới 1 giờ sáng. Tuần này tui làm chậm lại chút nha, ráng nữa sợ gói sót món."'],
 en:['Minh slumps against the cartons, yawning: "Two weeks packing till 1 AM. I need to slow down this week or I\'ll start leaving items out."'],
 ch:[{vi:'Cho nghỉ buổi chiều, đãi cơm tấm trà đá (₫80k)',en:'Give him the afternoon off, treat him to cơm tấm (₫80k)',fx:{cash:-80000,cap:-60,h:{minh:1}}},
     {vi:'Thưởng thêm ₫250k ráng một tuần',en:'Pay a ₫250k bonus to push one more week',fx:{cash:-250000,rr:.01}},
     {vi:'Ai cũng mệt, cứ làm bình thường',en:'Everyone\'s tired, keep going',fx:{h:{minh:-1},rr:.025}}]},
{id:'M8',who:'minh',when:()=>minhOn()&&G.month-(S.flags.minhM||0)>=2&&lastSold()>=300,
 vi:['Cuối ca, Minh ngập ngừng: "Hồi mới vô tháng có trăm đơn, giờ ba bốn trăm mà lương y cũ. Hay vượt 250 đơn thì mỗi đơn thêm 2 ngàn cho tui? Tui cày banh nóc!"'],
 en:['End of shift, Minh hesitates: "When I started we did 100 orders a month, now it\'s 300–400 on the same pay. Above 250, could I get ₫2,000 a parcel? I\'ll pack like a machine!"'],
 ch:[{vi:'Đồng ý thưởng theo đơn',en:'Agree to the per-parcel bonus',fx:{cap:130,cashPerOrder:-500,h:{minh:2},flag:'minhPiece'}},
     {vi:'Tăng lương cứng ₫400k',en:'Raise his flat pay by ₫400k',fx:{cash:-400000,cap:60,h:{minh:1}}},
     {vi:'Giữ nguyên lương',en:'Keep his pay as is',fx:{h:{minh:-1}}}]},
// ---------- family and friends ----------
{id:'F1',who:'tu',when:()=>G.month>=2&&owed('tu')>0,
 vi:['Cô Tư gọi hồ hởi: "Mấy dì trong xóm thấy shop con bán đắt quá nên gửi cô lấy 6 hộp xài thử! Người quen hết, con tính giá vốn với freeship qua nhà cô nghen, coi như quảng cáo!"'],
 en:['Aunt Tư calls, cheerful: "The aunties on my lane want six boxes to try! They\'re all neighbours, so cost price and free shipping to my house, okay? Think of it as word of mouth!"'],
 ch:[{vi:'Bán giá vốn, kèm giấy nhờ đặt qua link shop để có đánh giá',en:'Sell at cost, ask them to order via the shop link so reviews count',fx:{stock:-6,cash:-30000,rating:2,h:{tu:1}}},
     {vi:'Gửi giá vốn, ngoài sàn',en:'Send them at cost, off the platform',fx:{stock:-6,cash:-30000,h:{tu:1}}},
     {vi:'Tặng mã giảm 10% thay vì giá vốn',en:'Offer a 10% family voucher instead',fx:{stock:-4,h:{tu:-1}}}]},
{id:'F2',who:'tu',when:()=>stockNow()*(P0().cost||50000)>25e6&&G.cash<25e6,
 vi:['Cô Tư xách bịch trái cây ghé, hết hồn nhìn thùng chất tới trần: "Trời đất, tiền cô cho mượn con ôm hàng đầy phòng vầy, lỡ bán hông ra lấy gì trả nợ? Nhìn giống hồi cái quán cũ, cô lo quá…"'],
 en:['Aunt Tư drops by with fruit and stops at the cartons stacked to the ceiling: "You turned the cash into boxes? What if they don\'t sell before the debt is due? It reminds me of the old café…"'],
 ch:[{vi:'Mở laptop chỉ cô tốc độ bán và kế hoạch sale (1 ô)',en:'Show her your sales speed and sale plan on the laptop (1 slot)',fx:{slot:1,h:{tu:1},flag:'tuGrace'}},
     {vi:'Trả trước cô ₫5tr cho cô yên tâm',en:'Pay her ₫5M early to prove it',fx:{payDebt:['tu',5e6],h:{tu:1}}},
     {vi:'Trấn an qua loa',en:'Reassure her vaguely',fx:{}}]},
{id:'F3',who:'tu',when:()=>tierOf()>=1,
 vi:['Cô Tư dẫn theo thằng nhóc dán mắt vô điện thoại: "Thằng Bo con chú Bảy mới lên chưa có việc. Kho con rộng rồi, cho nó phụ dán băng keo vài tuần, trả rẻ rẻ cho nó có tiền cơm nghen!"'],
 en:['Aunt Tư arrives with a teenager glued to his phone: "Uncle Bảy\'s boy Bo just came up from the countryside. You\'ve got that storeroom now. Let him tape boxes for a few weeks, cheap, just meal money!"'],
 ch:[{vi:'Cho thử việc 2 tuần có chị Út kèm (₫800k)',en:'Two-week paid trial under Út (₫800k)',fx:{cash:-800000,cap:70,rating:-1,h:{tu:1}}},
     {vi:'Từ chối khéo, giải thích luật sàn gắt, mời Bo ăn trưa (₫150k)',en:'Decline kindly, explain the strict rules, buy Bo lunch (₫150k)',fx:{cash:-150000}},
     {vi:'Từ chối thẳng',en:'Refuse bluntly',fx:{h:{tu:-1}}}]},
{id:'F4',who:'tu',when:()=>pmTet(2,5)&&owed('tu')>=2e7,
 vi:['Cô Tư gọi lúc chập tối, giọng hơi ngại: "Nhà cô dưới quê dột mái sau đợt mưa, thợ nói tuần sau làm mới kịp Tết. Khoản của cô hẹn mùng Một, mà con xoay trước 10 triệu được hông?"'],
 en:['Aunt Tư calls at dusk, hesitant: "The storm left my roof leaking and it has to be fixed before Tết. I know your due date is Tết, but could you spare ₫10M early for materials?"'],
 ch:[{vi:'Chuyển ₫10tr trả bớt nợ',en:'Transfer ₫10M toward the loan',fx:{payDebt:['tu',1e7],h:{tu:2},flag:'tuGrace'}},
     {vi:'Chuyển ₫5tr',en:'Transfer ₫5M',fx:{payDebt:['tu',5e6],h:{tu:1}}},
     {vi:'Nói thật tiền đang nằm trong hàng Tết',en:'Explain honestly the cash is in Tết stock',fx:{}}]},
{id:'F5',who:'duy',when:()=>G.month>=6&&G.month<=8&&owed('duy')>=15e6,
 vi:['Duy ghé, áo còn dính bụi đường: "Nhà hàng tiệc cưới đổi ý đòi cọc 50% cuối tuần này, sớm hơn nửa tháng. Khoản 30 triệu hồi quán cũ, rút trước giùm tui 10 triệu chữa cháy nổi hông?"'],
 en:['Duy stops by, shirt dusty from the road: "The wedding venue moved the 50% deposit to this weekend, two weeks early. Out of the 30 million from the old café, can you pull ₫10M early?"'],
 ch:[{vi:'Trả trước Duy ₫10tr',en:'Pay Duy ₫10M early',fx:{payDebt:['duy',1e7],h:{duy:2},flag:'duyHelp'},after:{vi:'Duy giới thiệu đồng nghiệp của cô dâu tới shop. Tháng sau có thêm đơn quà.',en:'Duy introduces his bride\'s colleagues. Extra gift orders next month.'}},
     {vi:'Rút tiền về sớm (phí 2%) để trả Duy',en:'Use early payout (2% fee) to pay him',fx:{early:1,payDebt:['duy',1e7],h:{duy:2},flag:'duyHelp'}},
     {vi:'Nói tiền đang nằm trong hàng 11.11, 12.12',en:'Say the cash is in 11.11/12.12 stock',fx:{h:{duy:-1}}}]},
{id:'F6',who:'duy',when:()=>S.flags.duyHelp&&!S.flags.duyGift&&stockNow()>=60,
 vi:['Duy gửi hình ruy-băng: "Vợ sắp cưới muốn làm 60 phần quà nhỏ tặng bạn thân hôm cưới, thấy món bên shop hợp quá. Tính giá người nhà, thắt nơ giùm tụi tui kịp cuối tuần nha!"'],
 en:['Duy sends a photo of ribbons: "My fiancée wants 60 small thank-you gifts for the wedding and your product is perfect. Friend price, and tie the ribbons by the weekend?"'],
 ch:[{vi:'Bán giá vốn, tối ngồi thắt nơ kèm thiệp shop (1 ô)',en:'Sell at cost and tie ribbons with shop cards (1 slot)',fx:{slot:1,stock:-60,cash:0,h:{duy:1},org:.12,wks:2,flag:'duyGift'}},
     {vi:'Bán lời 10%, ngoài sàn',en:'Sell at a 10% margin off-platform',fx:{stock:-60,sellAt:1.1,flag:'duyGift'}},
     {vi:'Thôi, cần hàng cho 12.12',en:'Pass, you need the stock for 12.12',fx:{flag:'duyGift'}}]},
{id:'F7',who:'duy',when:()=>pmH('duy')>=2&&!(G.up&&G.up.table&&G.up.printer),
 vi:['Duy gọi: "Thằng bạn tui nghỉ bán phụ kiện đi làm văn phòng, thanh lý kệ sắt với máy in nhiệt còn ngon ơ. Cả bộ 900 ngàn hà, lấy hông tui chở qua lắp luôn?"'],
 en:['Duy calls: "A friend quit selling phone accessories and is clearing out his steel rack and thermal label printer. ₫900k for both. Want me to bring them over and set them up?"'],
 ch:[{vi:'Lấy cả bộ ₫900k, lắp với Duy (1 ô)',en:'Take both for ₫900k and set up with Duy (1 slot)',fx:{slot:1,cash:-900000,up:['table','printer']}},
     {vi:'Thôi, để dành mua đồ mới có bảo hành',en:'No, save for new gear with a warranty',fx:{}}]},
{id:'F8',who:'tu',when:()=>G.month>=6&&(S.taxY||G.month>=8),
 vi:['Sáng sớm cô Tư với mẹ gọi dồn dập: "Trên mạng đồn bán hàng trên sàn bị soi tài khoản truy thu cả trăm triệu! Hay kêu khách chuyển khoản vô tài khoản riêng của dì cho né bớt đi con!"'],
 en:['Aunt Tư and Mom call back to back: "People online say sellers are getting audited and fined hundreds of millions! Why not have buyers pay into your aunt\'s personal account to stay under the radar?"'],
 ch:[{vi:'Giải thích sàn đã khấu trừ 1,5% thuế, sắp xếp lại hoá đơn (1 ô)',en:'Explain the 1.5% platform withholding and sort your invoices (1 slot)',fx:{slot:1,ev:'inv'}},
     {vi:'Nghe lời, nhắn khách lớn chuyển khoản riêng',en:'Do it: ask big buyers to pay a personal account',fx:{pp:['chatOff',3,1],rating:-1}},
     {vi:'Gạt đi, quay lại gói hàng',en:'Wave it off and get back to packing',fx:{}}]},
// ---------- Linh and creators ----------
{id:'K1',who:'linh',when:()=>pmSale()&&D.acts.live&&pmH('linh')>=1,
 vi:['Hàng chất sẵn cho tối sale thì Linh gửi tin nhắn thoại giọng khàn đặc: "Cứu Linh, Linh sốt mất tiếng rồi, tối nay hông lên sóng nổi! Dời tuần sau, hay Linh trả cọc, hay bồ tự live để Linh chia sẻ kéo khách giùm?"'],
 en:['Stock is stacked for sale night when Linh sends a hoarse voice note: "Help, I\'ve lost my voice with a fever, I can\'t go live tonight! Reschedule, refund your deposit, or you go live and I\'ll repost it?"'],
 ch:[{vi:'Tự live, Linh chia sẻ (2 ô)',en:'Go live yourself with Linh reposting (2 slots)',fx:{slot:2,org:.1,h:{linh:1},skill:'mkt'}},
     {vi:'Đòi lại tiền cọc, bỏ live',en:'Take the deposit back and skip the live',fx:{cash:2e6,org:-.12}},
     {vi:'Dời qua tuần sau (ngoài sale)',en:'Move it to next week (no sale)',fx:{org:-.06}}]},
{id:'K2',who:'koc',when:()=>G.month>=3&&stockNow()>=40,
 vi:['Hộp thư tiếp thị liên kết có 5 tài khoản vài ngàn người theo dõi xin mẫu miễn phí để quay clip gắn giỏ. Không mất phí thuê, nhưng mỗi người xin 1–2 món, ship shop chịu.'],
 en:['Five small creators with a few thousand followers each ask for free samples to film shopping clips. No booking fee, just 1–2 units each with shipping on you.'],
 ch:[{vi:'Xem lịch sử tương tác, chỉ gửi 2 tài khoản thật (1 ô)',en:'Check their engagement, send to the 2 real ones (1 slot)',fx:{slot:1,stock:-2,cash:-40000,org:.12,wks:2}},
     {vi:'Gửi cả 5 khỏi coi',en:'Send all five without checking',fx:{stock:-8,cash:-120000,org:.03},after:{vi:'Ba tài khoản lặn mất tăm sau khi nhận hàng, một clip làm qua loa.',en:'Three vanish with the free goods, one posts a lazy clip.'}},
     {vi:'Từ chối hết',en:'Decline them all',fx:{}}]},
{id:'K3',who:'linh',when:()=>D.acts.live&&S.flags.linh===G.month,
 vi:['Giữa phiên live đông nghẹt, Linh che mic thì thầm: "Khách đòi deal sốc mới chốt! Bồ tung thêm mã giảm 15% trong 15 phút cho nổ ngàn đơn đi, chần chừ là tụt mắt xem liền!"'],
 en:['Mid-stream at peak viewers, Linh covers her mic: "Chat wants a shock deal! Drop an extra 15% voucher for fifteen minutes and we\'ll blow past a thousand orders. Hesitate and they leave!"'],
 ch:[{vi:'Không giảm, tặng quà nhỏ khi mua 2',en:'No, offer "buy 2, get a mini gift" instead',fx:{org:.08,h:{linh:-1}}},
     {vi:'Tung mã 15% không giới hạn',en:'Drop the 15% voucher, no cap',fx:{org:.25,marginHit:.15},after:{vi:'Đơn nổ tung, nhưng sau phí sàn và 10% hoa hồng của Linh, mỗi món lỗ vài ngàn.',en:'Orders explode, but after fees and Linh\'s 10% each unit loses money.'}},
     {vi:'Giới hạn 30 suất mồi',en:'Cap it at 30 claims as a loss leader',fx:{cash:-350000,org:.12}}]},
{id:'K4',who:'linh',when:()=>D.acts.live&&(pmCat('beauty')||pmCat('pet')),
 vi:['Hứng chí vì đơn nhảy liên tục, Linh hô trên sóng: "Cam kết hiệu quả 100% sau 3 ngày, không ưng đền gấp mười!" Góc màn hình vừa chớp cảnh báo quét từ khoá của sàn.'],
 en:['Fired up by the orders, Linh shouts on stream: "Guaranteed 100% results in three days or ten times your money back!" The dashboard flashes an automated keyword warning.'],
 ch:[{vi:'Lên mic đính chính, ghim banner, nhắc Linh',en:'Step in, pin a correction, brief Linh',fx:{org:-.04}},
     {vi:'Kệ, đơn đang về mà',en:'Let her keep going, orders are flying',fx:{org:.1,pp:['claim',2,.6],rr:.05}}]},
{id:'K5',who:'linh',when:()=>S.flags.linh===G.month-1&&WK()===1||D.acts.live&&WK()>=2&&WPM()>1,
 vi:['Tưởng bội thu sau đêm live, sáng ra hàng chục đơn bấm huỷ vì "đặt cho vui", số còn lại COD đi tỉnh shipper gọi không ai bắt máy. Linh nhắn: "Trời, phiên nào giờ khách cũng đặt theo cảm xúc vậy á bồ…"'],
 en:['After the big live night, you wake to dozens of impulse cancellations, and the rest are COD orders to buyers who don\'t pick up. Linh texts: "Ugh, live shoppers everywhere click like that lately…"'],
 ch:[{vi:'Gọi xác nhận đơn COD nhiều món trước khi giao (1 ô)',en:'Call to confirm multi-item COD orders before shipping (1 slot)',fx:{slot:1,rr:-.03}},
     {vi:'Giao lẹ trước khi khách đổi ý',en:'Ship fast before they change their minds',fx:{cash:-450000}},
     {vi:'Thương lượng hoa hồng Linh tính trên đơn thành công',en:'Renegotiate Linh\'s commission on delivered orders only',fx:{ifH:['linh',2],flag:'linhNet'}}]},
{id:'K6',who:'linh',when:()=>S.flags.linh&&G.month-S.flags.linh>=1&&G.month-S.flags.linh<=3,
 vi:['Mạng xã hội rần rần vụ Linh từng quảng cáo một hãng kem trộn kém chất lượng. Dưới clip ghim trên trang shop bắt đầu có bình luận: "Ủa shop này cũng thuê Linh, hàng có chuẩn hông?"'],
 en:['Social media blows up over a dodgy cream Linh promoted months ago. Comments appear under your pinned clip: "Wait, this shop hired Linh too. Is their stuff legit?"'],
 ch:[{vi:'Gỡ clip, đăng hoá đơn nhập hàng, tạm ngưng hợp tác',en:'Unpin the clip, post your invoices, pause the collab',fx:{org:-.05,h:{linh:-1}}},
     {vi:'Giữ clip, trả lời từng bình luận kèm hoá đơn (1 ô)',en:'Keep it and reply with invoices (1 slot)',fx:{slot:1,rating:-1}},
     {vi:'Kệ',en:'Ignore it',fx:{rating:-4,rr:.04}}]},
{id:'K7',who:'koc',when:()=>G.month>=5&&D.focus.media,
 vi:['Bạn KOC ra đơn đều nhất nhắn thật thà: "Shop ơi, bên VyVy mời em gắn link sản phẩm y chang, hoa hồng 15% lận (mình đang để 8%). Em quen làm với shop nên hỏi trước."'],
 en:['Your best affiliate creator messages honestly: "VyVy\'s shop offered me 15% commission to switch my links to their listing (you pay 8%). I like working with you, so I\'m asking first."'],
 ch:[{vi:'Nâng lên 12%, cho xem trước sản phẩm mới',en:'Match 12% and give her early access',fx:{marginHit:.02}},
     {vi:'Để bạn đi, tự quay 2 clip (1 ô)',en:'Let her go, film 2 videos yourself (1 slot)',fx:{slot:1,org:-.1,wks:3,skill:'mkt'}},
     {vi:'Nâng 15% cho tất cả',en:'Match 15% for everyone',fx:{marginHit:.04}}]},
{id:'K8',who:'linh',when:()=>pmH('linh')>=2&&G.month>=4,
 vi:['Tắt đèn live lúc 11 giờ đêm, Linh rủ ra xe hủ tiếu gõ đầu phố. Vắt chanh vô tô, Linh mở sổ tay: "Trên sóng Linh hông tiện nói, chứ khách hỏi kỹ ba điểm này mà ảnh mô tả chưa ghi nè…"'],
 en:['Ring lights off at 11 PM, Linh takes you to the noodle cart on the corner. Squeezing lime, she opens a notebook: "I couldn\'t say it on camera, but buyers kept asking about three things your photos don\'t show…"'],
 ch:[{vi:'Đãi hủ tiếu, sửa mô tả liền (₫70k, 1 ô)',en:'Treat her to noodles and fix the listing now (₫70k, 1 slot)',fx:{cash:-70000,slot:1,h:{linh:1},flag:'listFix'},after:{vi:'Mô tả rõ hơn, khách ít do dự. Tỉ lệ chốt đơn tăng lâu dài.',en:'Clearer listing, fewer hesitant buyers. Conversion is up for good.'}},
     {vi:'Đãi hủ tiếu, ghi chú để sau (₫70k)',en:'Treat her, note it for later (₫70k)',fx:{cash:-70000,h:{linh:1}}}]}
];
// ---------- engine ----------
function pmCtx(){return typeof W==='function'?W():null}
function pmName(w){return T.names[w]||(PMN[w]&&PMN[w][LANG])||w}
function pmCan(c){const f=c.fx||{},n=WPM(),pc=P0().cost||50000;if(f.slot&&S.slots<f.slot)return false;const need=-(f.cash||0)+(f.buy?f.buy*pc*(1+(f.costUp||0))*(1-(f.credit||0)):0)-(f.cashPerOrder||0)*Math.max(10,lastSold()/n)+(!f.buy&&f.costUp>0?f.costUp*Math.max(60,lastSold())*pc/n*(f.costUp>=.1?Math.min(n,4):1):0)+(f.payDebt&&!f.early?Math.min(f.payDebt[1],owed(f.payDebt[0])):0);if(need>0&&G.cash-estBuy()<need)return false;if(f.stock&&f.stock<0&&P0().stock<-f.stock)return false;return true}
function pmApply(f,silent){const n=WPM(),wk=f.wks||1,m=G.month,share=Math.min(1,wk/n);
  if(f.slot)use(f.slot);if(f.cash)G.cash+=f.cash;if(f.h)for(const k in f.h){if(k==='tu'||k==='duy'){S.hearts[k]=Math.max(0,Math.min(5,(S.hearts[k]||2)+f.h[k]))}else heart(k,f.h[k])}
  if(f.rating)G.rating=Math.max(0,Math.min(100,G.rating+f.rating));
  if(f.org)G.mods.push({until:m+(wk>4?Math.ceil(wk/4)-1:0),org:1+f.org*share,pm:1});
  if(f.rr)G.mods.push({until:m,rr:1+f.rr*4/n,pm:1});
  if(f.marginHit)G.mods.push({until:m,org:1+f.marginHit*.5/n,pm:1}),G.cash-=Math.round(f.marginHit*lastSold()*((D.prods[0]||{}).price||150000)*.25/n);
  if(f.pp){const [k,pts,p]=f.pp;if(Math.random()<(p===undefined?1:p))(S.ppQ||(S.ppQ=[])).push({k,n:pts})}
  if(f.ev)evGet(f.ev);if(f.flag)S.flags[f.flag]=G.month;
  if(f.cap)S.d.packBonus=(S.d.packBonus||0)+f.cap;
  if(f.stock){const p=P0(),q=f.stock<0?Math.min(p.stock,-f.stock):0;p.stock=f.stock<0?p.stock-q:p.stock+f.stock;if(f.sellAt&&q)G.cash+=Math.round(q*p.cost*f.sellAt)}
  if(f.buy){const p=P0(),q=f.buy,uc=Math.round(p.cost*(1+(f.costUp||0)));G.cash-=Math.round(q*uc*(1-(f.credit||0)));if(f.credit)(S.pmDebt||(S.pmDebt=[])).push({amt:Math.round(q*uc*f.credit),due:wkIdx()+1});const tot=p.stock*p.cost+q*uc;p.stock+=q;p.cost=Math.round(tot/Math.max(1,p.stock))}
  else if(f.costUp){if(f.costUp<0)S.flags.costDown=G.month;else G.cash-=Math.round(f.costUp*Math.max(60,lastSold())*(P0().cost||50000)/n*(f.costUp>=.1?Math.min(n,4):1))}
  if(f.cancel){const L=LOs();if(L)L.can+=f.cancel}
  if(f.miss){const L=LOs();if(L){const add=Math.round(Math.max(3,L.arr*f.miss/n));L.late1=(L.late1||0)+add;if(L.picked)L.lw=(L.lw||0)+add;else L.lwX=(L.lwX||0)+add}}
  if(f.noPick)S.noPickW=1;if(f.waive)S.waivedW=1;
  if(f.cashPerOrder)G.cash+=Math.round(f.cashPerOrder*Math.max(10,lastSold()/n));
  if(f.payDebt){const [k,a]=f.payDebt;try{const v=Math.min(a,owed(k));if(f.early&&G.cash<v&&G.pending>0){const x=Math.min(G.pending,Math.ceil((v-G.cash)/.98));G.pending-=x;G.cash+=Math.round(x*.98)}payDebt(k,v)}catch(e){}}
  if(f.up)for(const u of f.up){G.up=G.up||{};G.up[u]=1}
  if(f.skill)try{const x=G.xp||(G.xp={});x[f.skill]=(x[f.skill]||0)+2}catch(e){}
  if(f.ifH){const [k,lv]=f.ifH;if(pmH(k)<lv&&!silent)setTimeout(()=>toast(LANG==='vi'?'Không kịp rồi…':'Too late…'),400)}
  if(f.cashIf){const {lt,v}=f.cashIf;if(pmH(lt[0])<lt[1])G.cash+=v}
  hud()}
function pmEligible(){const done=S.pmDone||(S.pmDone={}),yr0=Math.floor((G.month-1)/12);return PM.filter(p=>{if(done[p.id]!==undefined&&Math.floor((done[p.id]-1)/12)===yr0)return false;if(p.who==='minh'&&!minhOn())return false;try{return!!p.when()}catch(e){return false}})}
function pmShow(p){const L=LANG==='vi'?'vi':'en',who=['tung','sau','minh','linh','tu'].includes(p.who)&&T.names[p.who]?p.who:null;(S.pmDone||(S.pmDone={}))[p.id]=G.month;S.pmW=wkIdx();sfx('chime');
  const lines=p[L].map(x=>who?x:`<b>${pmName(p.who)}</b>: ${x}`);
  say(who,lines,p.ch.map((c,i)=>({t:c[L],dis:!pmCan(c),fn:()=>{pmApply(c.fx||{});const msg=c.after?c.after[L]:'';if(c.next)(S.pmNext||(S.pmNext=[])).push({at:wkIdx()+1,msg:c.next[L],fx:c.next.fx||{}});(S.pmLog||(S.pmLog=[])).push({id:p.id,c:i,m:G.month,w:WK()});save();if(msg)say(null,[msg])}})))}
// one moment per game day, once the player has used a slot; and none in the first month's tutorial
setInterval(()=>{try{if(!S||!G||S.stage!=='day'||UI||$('mg')||AP||CUR==='island')return;if(!S.flags.khai1||G.month<2)return;if(S.pmW===wkIdx()||dayUsed()<1)return;if(S.pmTry===wkIdx())return;S.pmTry=wkIdx();
  if(Math.random()>(WPM()===1?.9:.6))return;const el=pmEligible();if(!el.length)return;pmShow(el[Math.floor(Math.random()*el.length)])}catch(e){console.error(e)}},1500);
// consequences next week + credit owed to Bà Sáu
function pmWeek(){const now=wkIdx(),q=S.pmNext||[];S.pmNext=q.filter(x=>x.at>now);for(const x of q.filter(x=>x.at<=now)){pmApply(x.fx,true);setTimeout(()=>tick('💬 '+x.msg,'w'),2600)}
  for(const d of (S.pmDebt||[]).filter(d=>d.due<=now)){const v=Math.min(d.amt,Math.max(0,G.cash));G.cash-=v;d.amt-=v;if(d.amt>0)d.due=now+1;else heart('sau',1);setTimeout(()=>toast(LANG==='vi'?`Trả bà Sáu tiền gối đầu: −${money(v)}`:`Paid Mrs Sáu the credit: −${money(v)}`),3200)}S.pmDebt=(S.pmDebt||[]).filter(d=>d.amt>0&&d.due>now)}
weekHooks.push(pmWeek);
// lasting perks
{const _n=nextMonth;nextMonth=function(){const r=_n.apply(this,arguments);try{pmWeek()}catch(e){console.error(e)}try{if(S.flags.tungLoyal)S.d.packBonus=(S.d.packBonus||0)+40*WPM();if(S.flags.minhPiece)S.d.packBonus=(S.d.packBonus||0)+130;if(S.flags.listFix)G.mods.push({until:G.month,org:1.04,pm:1});
  if(S.flags.bulkPack&&G.month-S.flags.bulkPack<=2)G.cash+=Math.round(900*lastSold());if(S.flags.costDown&&G.month-S.flags.costDown<=6)G.cash+=Math.round(.03*Math.max(60,lastSold())*(P0().cost||50000))}catch(e){}return r}}
for(const l of ['vi','en']){const lb=TX[l].lab||(TX[l].lab={});if(!lb.tu)lb.tu=l==='vi'?'Cô Tư':'Aunt Tư';if(!lb.duy)lb.duy='Duy'}
