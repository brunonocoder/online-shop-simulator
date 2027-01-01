// ===== v3.4 global marketplace mechanics inspired by Amazon/eBay (owner: global mechanics) =====
// Fictional programs, all about selling: Hộp Mua Ngay (buy box), Kho Sàn (fulfilled by the platform), Trả giá (best offer),
// Bán quốc tế (cross-border SG/MY), Người bán uy tín (90-day top seller) + Đảm bảo hoàn tiền (money-back claims).
// Everything wraps existing functions; state lives in S.glb (story) and p.glb (per-product demand factor, copied into projections).
// v3.5: Kho Sàn charges per-order pick & pack at settlement (refunding the home box-and-tape cost the engine already charged), a small inbound fee, aged stock from 3 months.
const GLBF={inb:1000,pick:3500,sto:1000,stoQ4:2000,lt:4000,ltM:3,rm:2000,conv:.05};
const GLBBAT=[[30,75,150],[100,250,500],[250,500,1000]];// send batch sizes by shop tier
// v3.5: cross-border works like Shopee SIP: by invitation, no monthly fee, list and get paid in VND (no FX), a per-order service fee (assumption),
// the platform adds its own markup (mk, assumption ~10–12%) to the overseas buyer price. Returned overseas parcels are not shipped back.
const GLBX={sg:{d:.06,mk:.12,fee:.04,rr:.05,ship:'7–12',cur:'S$',rate:19000},my:{d:.05,mk:.1,fee:.03,rr:.06,ship:'6–10',cur:'RM',rate:5600}};
const GLBB={pr:.4,rt:.2,ot:.2,st:.1,ful:.1,ls:.1,base:.3,slope:3};
const GLBR={ot:.9,star:4.6,ord:150,cl:1};
const GLBCOD=32000;// a COD parcel that comes back: two-way shipping, same as a refused COD parcel (v21 'cod' exception)
const GLBT={vi:{tab:'Toàn cầu',how:'Cách tính',sum:{bb:'Nút "Mua ngay" khi khách so giá hàng phổ thông',fba:'Sàn lấy, đóng và giao giúp bạn, tính phí từng đơn',xb:'Bán sang Singapore, Malaysia (theo thư mời)',trs:'Danh hiệu 90 ngày: hoàn 10% phí'},sub:{bb:'Hộp Mua Ngay',fba:'Kho Sàn',xb:'Quốc tế',trs:'Xuất sắc'},lock2:'Mở từ tháng thứ 2 kinh doanh, khi shop đã có đơn.',
  bbHelp:'Sàn trong game có thẻ so giá cho hàng phổ thông mà nhiều shop cùng bán (cùng mẫu, cùng mã vạch). Shop điểm cao nhất được nút "Mua ngay" trên thẻ. Mỗi shop vẫn có trang riêng như trên các sàn lớn ở Việt Nam, nên thẻ chỉ ảnh hưởng nhóm khách đang so giá. Hàng độc quyền của HTX Đảo Dừa và hàng thương hiệu riêng không vào thẻ. Sàn chấm: giá 40% (so với shop bán lẻ rẻ nhất, không so với kho sỉ), đánh giá 20%, giao đúng hạn 20%, tồn kho 10%, Kho Sàn 10%. Giữ nút: đơn tự nhiên của món đó +5%. Mất nút: chỉ −2%, vì khách vào thẳng shop bạn vẫn mua bình thường. Tính lại đầu mỗi tuần và ngay khi bạn đổi giá hay tồn kho.',
  st:{hold:'Bạn đang giữ nút "Mua ngay"',rot:n=>`Chia lượt với ${n}: điểm sát nhau nên sàn xoay vòng`,lose:n=>`${n} đang giữ nút "Mua ngay"`,oos:'Hết hàng: không lên thẻ so giá',own:'Hàng riêng của shop: không có thẻ so giá'},
  ownW:{isl:'Hàng độc quyền HTX Đảo Dừa, shop khác không bán. Khách chỉ mua được ở trang của bạn.',brand:'Hàng thương hiệu riêng của bạn. Khách chỉ mua được ở trang của bạn, không bị gom chung.'},
  share:p=>`Trong nhóm khách so giá, khoảng ${p} chọn shop bạn`,eff:x=>`Ảnh hưởng tới đơn tự nhiên của món này: <b>${x}</b>`,sellers:n=>`${n} shop cùng bán mẫu này`,effAll:x=>`Tổng cộng: đơn tự nhiên ${x} so với khi không có thẻ so giá.`,
  f:{pr:'Giá',rt:'Đánh giá',ot:'Giao đúng hạn',st:'Tồn kho',ful:'Cách giao'},fbaL:'Kho Sàn',selfL:'Tự giao',you:'Bạn',score:'Điểm',
  tip:{pr:x=>`Giá bạn cao hơn shop giữ nút ${x}. Giảm giá hoặc chạy khuyến mãi để giành lại.`,rt:'Đánh giá thấp hơn: chăm khách, trả lời đánh giá xấu.',ot:'Giao đúng hạn thấp hơn: đóng hàng kịp chuyến lấy.',st:'Tồn kho mỏng: nhập thêm hàng.',ful:'Gửi hàng vào Kho Sàn để được điểm giao hàng tối đa.',ok:'Giữ giá, giữ tồn kho và giao đúng hạn để giữ nút.'},
  more:'Xem lý do',
  fbaHelp:(pk,pick)=>`Gửi hàng vào kho của sàn. Đơn từ kho do sàn lấy, đóng và giao: không tốn sức đóng gói của bạn, không bị tính trễ, có nhãn "⚡ Giao nhanh" (+5% chuyển đổi) và điểm giao hàng tối đa trong thẻ so giá. Phí: nhập kho ₫1k/món; lấy và đóng gói ${pick}/đơn, tính lúc chốt tháng (sàn trả lại ${pk} hộp, băng keo bạn khỏi tự đóng); lưu kho ₫1k/món/tháng (tháng 10–12: ₫2k); hàng nằm từ 3 tháng thêm ₫4k/món/tháng; rút về ₫2k/món. Hàng trong Kho Sàn chỉ bán trên sàn: không dùng cho trả giá, bán sỉ hay giao gấp.`,
  home:'Ở nhà',wh:'Ở Kho Sàn',old:'nằm từ 3 tháng',send:'Gửi (1 ô)',pull:'Rút hết về',cover:p=>`Kho Sàn giao ~${p} đơn của sản phẩm này`,monthN:n=>`Tháng này Kho Sàn dự kiến tự giao ~${n} đơn.`,
  perOrd:(pick,pk,net)=>`Mỗi đơn từ kho: lấy và đóng gói ${pick}, trả lại ${pk} hộp tự đóng → chênh ${net}.`,
  sent:(n,f)=>`📦 Đã gửi ${n} món vào Kho Sàn. Phí nhập kho ${f}.`,pulled:(n,f)=>`↩ Đã rút ${n} món về nhà. Phí ${f}.`,noHome:'Không còn hàng ở nhà để gửi.',noWh:'Kho Sàn không còn món nào.',stoNow:(a,b)=>`Phí lưu kho tạm tính tháng này: ${a}${b?` (hàng để lâu ${b})`:''}`,
  xbHelp:'Bán sang Singapore và Malaysia qua chương trình xuyên biên giới của sàn, giống cách các sàn lớn đang làm. Sàn mời shop đủ điều kiện, không thu phí tháng. Bạn vẫn niêm yết giá VND, gửi hàng tới kho trung chuyển trong nước như đơn thường, và nhận tiền bằng VND nên không lo tỷ giá. Sàn tự cộng phí dịch vụ, vận chuyển (ước tính 10–12%) vào giá khách nước ngoài trả. Bạn trả phí dịch vụ mỗi đơn (ước tính SG 4%, MY 3%). Đơn bị trả từ nước ngoài thì mất tiền hàng, vì gửi về không đáng.',
  lock6:'Sàn gửi thư mời khi shop bán đủ 6 tháng và điểm shop ≥ 70.',inv:m=>`📩 Sàn đã mời shop bạn bán quốc tế (tháng ${m}).`,invNote:'📩 Thư mời từ sàn: shop bạn đủ điều kiện bán sang Singapore và Malaysia. Xem Kênh Bán → Toàn cầu → Quốc tế.',
  mk:{sg:'Singapore',my:'Malaysia'},dem:'Đơn thêm',buyer:'Khách bên đó trả',buyerV:(a,mk)=>`~${a} (giá bạn + ~${mk} phí sàn)`,get:'Bạn nhận',getV:'giá VND như trong nước',fee:'Phí dịch vụ mỗi đơn',ship:'Giao hàng',shipD:d=>`${d} ngày`,ret:'Đơn bị trả (mất tiền hàng)',
  est:'Ước tính mỗi tháng',estV:(n,x)=>`+${n} đơn · lãi thêm ${x}`,estN:'Theo giá và lượng bán hiện tại, đã trừ phí dịch vụ và đơn bị trả.',
  reg:'Đăng ký (dịch listing: 1 ô)',on:'Đang bật · Tắt',off:'Bật lại',next:'Bật/tắt có hiệu lực từ tháng sau.',act:'Tháng này đang bán',wait:'Bắt đầu từ tháng sau',stop:'Tắt từ tháng sau',regd:m=>`🌏 Đã đăng ký bán sang ${m}. Bắt đầu từ tháng sau.`,lowR:'Điểm shop dưới 70: tháng sau chưa bán quốc tế được.',noInv:'Sàn chưa gửi thư mời.',
  trsN:'Nhà bán Xuất Sắc (90 ngày)',trsHelp:'Chương trình riêng của sàn trong game, giống danh hiệu "Top Rated" của các sàn Âu Mỹ. Sàn Việt thường chỉ cho huy hiệu "Yêu Thích" để tăng hiển thị, không hoàn phí. Khác huy hiệu tháng "Shop Uy Tín". Sàn xét 90 ngày gần nhất (3 tháng) lúc chốt tháng. Đạt thì tháng sau được hoàn 10% phí hoa hồng và được đẩy nhẹ trong tìm kiếm (+5%).',
  crit:{mon:'Đủ 3 tháng bán',ot:'Giao đúng hạn 90 ngày ≥ 90%',star:'Đánh giá ≥ 4,6★',pen:'Không bị phạt (cấp 0, dưới 3 điểm)',cl:'Thua khiếu nại hoàn tiền ≤ 1',ord:'Ít nhất 150 đơn trong 90 ngày'},
  trsOn:'⭐ Bạn là Nhà bán Xuất Sắc tháng này: hoàn 10% phí hoa hồng, tìm kiếm +5%.',trsOff:'Chưa đạt. Sàn chấm lại khi chốt tháng.',trsTag:'⭐ Xuất sắc 90n',
  clN:'Đảm bảo hoàn tiền',clHelp:'Chỉ áp dụng cho đơn đã trả trước (ví, thẻ). Khách báo không nhận được hàng thì sàn mở khiếu nại. Ảnh bàn giao cho shipper (có giờ) hoặc nhật ký gọi shipper giúp bạn thắng. Thua thì sàn hoàn tiền cho khách và hoàn lại phí sàn, nên shop mất phần tiền hàng đã nhận. Đơn COD (trả khi nhận) thì khách chưa trả tiền: không giao được thì hàng hoàn về và shop chịu ₫32k phí ship hai chiều. Đơn do Kho Sàn giao thì sàn tự lo. Thua khiếu nại bị tính vào danh hiệu Nhà bán Xuất Sắc.',clStat:(w,l)=>`90 ngày qua: thắng ${w}, thua ${l}`,
  rep:'Sàn toàn cầu',rBB:(h,n)=>`🛒 Giữ nút "Mua ngay" ${h}/${n} lượt-tuần`,rFba:n=>`📦 Kho Sàn giao ${n} đơn`,rIn:'Phí nhập kho',rRm:'Phí rút hàng',rSto:'Phí lưu kho',rLt:'Hàng để lâu (từ 3 tháng)',rPick:(n,a,b)=>`Lấy và đóng gói ${n} đơn <small>(${a}/đơn, trừ ${b} hộp tự đóng)</small>`,
  rXb:(m,n)=>`🌏 ${m}: ${n} đơn`,rXbD:r=>`phí dịch vụ, ${r} đơn bị trả`,rXbG:(g,x)=>`Lãi gộp các đơn quốc tế khoảng ${g}, đã nằm trong doanh số. Trừ phí và đơn bị trả: lãi ròng khoảng ${x}.`,
  rOff:n=>`🤝 Trả giá: chốt ${n} món`,rCl:(w,l)=>`🛡 Khiếu nại hoàn tiền: thắng ${w}, thua ${l}`,rCod:n=>`↩ Đơn COD hoàn về: ${n}`,rTrs:'⭐ Nhà bán Xuất Sắc: hoàn 10% phí',rTot:'Cộng dồn',trsNew:'⭐ Đạt Nhà bán Xuất Sắc cho tháng sau: hoàn 10% phí, tìm kiếm +5%.',trsLost:'Mất danh hiệu Nhà bán Xuất Sắc tháng sau.',
  offQ:(u,q,p,o)=>`${u}: "Shop bớt được không? Mình lấy ${q} món ${p}, ${o} một món nha."`,offL:(pr,pc)=>`Niêm yết ${pr} · khách trả thấp hơn ${pc}`,offM:(a,b)=>`Lãi mỗi món: nhận ${a} · trả lại ${b}`,
  offO:(a,b)=>[`✅ Nhận giá ${a}`,`↔ Trả lại ${b}`,'✖ Từ chối'],
  offR:{acc:(q,p,x)=>`Chốt ${q} món giá ${p}. Lãi ${x}.`,cOk:(q,p,x)=>`Khách đồng ý giá ${p}. Chốt ${q} món, lãi ${x}.`,cNo:'Khách thấy vẫn mắc nên thôi.',full:(q,x)=>`Khách nghĩ lại, mua ${q} món giá niêm yết! Lãi ${x}.`,dec:'Khách cảm ơn rồi đi.',late:'Không trả lời kịp, khách mua shop khác.',noS:'Hàng ở nhà không đủ (hàng trong Kho Sàn chỉ bán trên sàn).'},
  bulkNoHome:'Hàng ở nhà không đủ cho đơn sỉ (hàng trong Kho Sàn chỉ bán trên sàn). Bạn đành từ chối.',
  clQ:(u,id,a,pay)=>`${u} báo chưa nhận được đơn ${id} (${a}, đã trả qua ${pay}). Sàn mở khiếu nại "Đảm bảo hoàn tiền".`,clF:'Đơn này do Kho Sàn giao.',clEv:e=>`Bằng chứng đang có: ${e}`,clNone:'chưa có (nhớ nói chuyện với shipper lúc lấy hàng)',clLoss:(a,b)=>`Nếu thua: sàn hoàn ${a} cho khách, hoàn phí sàn cho bạn, shop mất ${b}.`,
  clO:['📸 Gửi ảnh bàn giao + mã vận đơn','💸 Hoàn tiền luôn','📞 Gọi shipper kiểm tra (1 ô)'],
  codT:'Đơn COD chưa giao được',codQ:(u,id,a)=>`${u} báo chưa nhận được đơn COD ${id} (${a}). Khách chưa trả tiền nên không có hoàn tiền. Nếu không giao lại được, hàng hoàn về shop và bạn chịu ₫32k phí ship hai chiều.`,
  codO:['📞 Gọi shipper hẹn giao lại (1 ô)','↩ Để hàng hoàn về'],
  codR:{ok:'Shipper hẹn lại với khách, giao thành công. Không mất gì.',back:a=>`Hàng đang hoàn về shop. Phí ship hai chiều ${a}. Không tính là thua khiếu nại.`,late:'Không xử lý kịp, hàng tự hoàn về.'},
  clR:{win:'Sàn xem ảnh bàn giao có giờ, xử shop thắng. Không mất tiền.',winF:'Kho Sàn có dữ liệu giao hàng, sàn tự xử shop thắng.',lose:(a,b)=>`Không có bằng chứng bàn giao: sàn hoàn ${a} cho khách và hoàn phí sàn, shop mất ${b}. Ghi một lần thua khiếu nại.`,ref:(a,b)=>`Đã hoàn ${a} cho khách (shop mất ${b} sau khi sàn hoàn phí). Không tính là thua khiếu nại.`,cOk:'Shipper giao nhầm nhà bên, đã lấy lại giao cho khách. Sàn đóng khiếu nại.',cNo:(a,b)=>`Shipper không nhớ. Bạn hoàn ${a} để giữ uy tín, mất ${b} (không tính thua).`,late:'Quá hạn trả lời, sàn tự xử.'},
  pay:{vi:'VíPay',card:'thẻ'}},
 en:{tab:'Global',how:'How it works',sum:{bb:'The "Buy now" button when shoppers compare a common catalog item',fba:'The platform picks, packs and ships for you, for a per-order fee',xb:'Sell to Singapore and Malaysia (by invitation)',trs:'A 90-day title: 10% fee rebate'},sub:{bb:'Buy Now Box',fba:'Warehouse',xb:'Abroad',trs:'Top Rated'},lock2:'Opens in your second month of trading, once your shop has orders.',
  bbHelp:'The game\'s platform shows a price-comparison card for common catalog items that several shops sell (same model, same barcode). The shop with the best score gets the card\'s "Buy now" button. Every shop still has its own listing page, as on the big Vietnamese marketplaces, so the card only affects shoppers who are comparing prices. Exclusive Coconut Isle co-op goods and your own-brand products never go on a card. Scoring: price 40% (against the cheapest retail shop, not bulk distributors), rating 20%, on-time rate 20%, stock 10%, Platform Warehouse 10%. Holding the button: +5% organic orders for that item. Losing it: only −2%, because buyers who come straight to your shop still buy. Recalculated each week and as soon as you change a price or your stock.',
  st:{hold:'You hold the "Buy now" button',rot:n=>`Rotating with ${n}: the scores are close, so the platform takes turns`,lose:n=>`${n} holds the "Buy now" button`,oos:'Out of stock: not on the comparison card',own:'Your own item: no comparison card'},
  ownW:{isl:'Exclusive Coconut Isle co-op goods that no other shop sells. Buyers can only get them on your page.',brand:'Your own-brand product. Buyers can only get it on your page; it is never grouped with other shops.'},
  share:p=>`Of shoppers comparing prices, about ${p} pick your shop`,eff:x=>`Effect on this item's organic orders: <b>${x}</b>`,sellers:n=>`${n} shops sell this model`,effAll:x=>`Overall: organic orders ${x} compared with no comparison card.`,
  f:{pr:'Price',rt:'Rating',ot:'On time',st:'Stock',ful:'Fulfilment'},fbaL:'Warehouse',selfL:'Self-ship',you:'You',score:'Score',
  tip:{pr:x=>`Your price is ${x} above the button holder. Cut the price or run a promo to win it back.`,rt:'Lower rating: look after buyers and answer bad reviews.',ot:'Lower on-time rate: pack in time for the pickup.',st:'Thin stock: restock.',ful:'Send stock to the Platform Warehouse for the top fulfilment score.',ok:'Keep your price, stock and on-time rate to keep the button.'},
  more:'See why',
  fbaHelp:(pk,pick)=>`Send stock to the platform's warehouse. The platform picks, packs and ships those orders: they don't use your packing capacity, can't be late, get a "⚡ Fast delivery" badge (+5% conversion) and the top fulfilment score on the comparison card. Fees: inbound ₫1k/unit; pick and pack ${pick}/order, charged when the month closes (you get back the ${pk} box and tape you no longer use); storage ₫1k/unit/month (Oct–Dec: ₫2k); stock held 3 months or more adds ₫4k/unit/month; removal ₫2k/unit. Warehouse stock only sells on the platform: not for offers, wholesale or rush deliveries.`,
  home:'At home',wh:'In warehouse',old:'held 3+ months',send:'Send (1 slot)',pull:'Pull all back',cover:p=>`The warehouse ships ~${p} of this product's orders`,monthN:n=>`This month the warehouse should ship ~${n} orders for you.`,
  perOrd:(pick,pk,net)=>`Per warehouse order: pick and pack ${pick}, minus the ${pk} box you don't pack → ${net}.`,
  sent:(n,f)=>`📦 Sent ${n} units to the Platform Warehouse. Inbound fee ${f}.`,pulled:(n,f)=>`↩ Pulled ${n} units back home. Fee ${f}.`,noHome:'No stock left at home to send.',noWh:'Nothing in the warehouse.',stoNow:(a,b)=>`Storage so far this month: ${a}${b?` (aged stock ${b})`:''}`,
  xbHelp:'Sell to Singapore and Malaysia through the platform\'s cross-border program, like the ones on the big marketplaces. The platform invites shops that qualify, and there is no monthly fee. You keep listing in VND, drop parcels at the domestic hub like normal orders, and get paid in VND, so exchange rates don\'t touch you. The platform adds its own service and shipping markup (about 10–12%, an estimate) to the overseas buyer\'s price. You pay a service fee per order (estimated SG 4%, MY 3%). Parcels returned from abroad are a loss of the sale, because shipping them back isn\'t worth it.',
  lock6:'The platform sends an invitation once your shop has sold for 6 months with a shop score of 70+.',inv:m=>`📩 The platform invited your shop to sell abroad (month ${m}).`,invNote:'📩 Invitation from the platform: your shop qualifies to sell to Singapore and Malaysia. See Seller Hub → Global → Abroad.',
  mk:{sg:'Singapore',my:'Malaysia'},dem:'Extra orders',buyer:'The buyer there pays',buyerV:(a,mk)=>`~${a} (your price + ~${mk} platform markup)`,get:'You receive',getV:'your VND price, as at home',fee:'Service fee per order',ship:'Delivery',shipD:d=>`${d} days`,ret:'Returned (sale lost)',
  est:'Estimate per month',estV:(n,x)=>`+${n} orders · extra profit ${x}`,estN:'At your current prices and sales, after the service fee and returns.',
  reg:'Sign up (translate listings: 1 slot)',on:'On · Turn off',off:'Turn on',next:'Changes take effect next month.',act:'Selling this month',wait:'Starts next month',stop:'Stops next month',regd:m=>`🌏 Signed up to sell to ${m}. It starts next month.`,lowR:'Shop score below 70: no cross-border sales next month.',noInv:'No invitation from the platform yet.',
  trsN:'Top Rated Seller (90 days)',trsHelp:'A program of the game\'s platform, like the Top Rated badge on Western marketplaces. Southeast Asian marketplaces usually give a "Preferred" badge for visibility, with no fee rebate. Not the same as the monthly "Trusted Shop" badge. Judged on the last 90 days (3 months) when the month closes. If you qualify, next month you get 10% of the commission fee back and a small search boost (+5%).',
  crit:{mon:'3 months of selling',ot:'On-time rate over 90 days ≥ 90%',star:'Rating ≥ 4.6★',pen:'No penalty (tier 0, under 3 points)',cl:'At most 1 money-back claim lost',ord:'At least 150 orders in 90 days'},
  trsOn:'⭐ You are a Top Rated Seller this month: 10% commission back, +5% in search.',trsOff:'Not yet. Checked again when the month closes.',trsTag:'⭐ Top Rated',
  clN:'Money-back guarantee',clHelp:'Only for prepaid orders (wallet, card). When a buyer says an item never arrived, the platform opens a claim. A timestamped handover photo or a courier call log wins it for you. If you lose, the platform refunds the buyer and gives back its fees, so you lose the payout you received. Cash-on-delivery buyers haven\'t paid yet: if the parcel can\'t be delivered it comes back and you pay ₫32k two-way shipping. Orders shipped by the Platform Warehouse are handled by the platform. Lost claims count against Top Rated Seller.',clStat:(w,l)=>`Last 90 days: won ${w}, lost ${l}`,
  rep:'Global marketplace',rBB:(h,n)=>`🛒 Held the "Buy now" button ${h}/${n} product-weeks`,rFba:n=>`📦 Platform Warehouse shipped ${n} orders`,rIn:'Inbound fees',rRm:'Removal fees',rSto:'Storage',rLt:'Aged stock (3+ months)',rPick:(n,a,b)=>`Pick and pack, ${n} orders <small>(${a}/order, minus ${b} box)</small>`,
  rXb:(m,n)=>`🌏 ${m}: ${n} orders`,rXbD:r=>`service fee, ${r} returned`,rXbG:(g,x)=>`Gross profit on these overseas orders, about ${g}, is already in your sales. After fees and returns: net about ${x}.`,
  rOff:n=>`🤝 Offers: sold ${n} units`,rCl:(w,l)=>`🛡 Money-back claims: won ${w}, lost ${l}`,rCod:n=>`↩ COD parcels returned: ${n}`,rTrs:'⭐ Top Rated Seller: 10% fee rebate',rTot:'Total',trsNew:'⭐ Top Rated Seller for next month: 10% fees back, +5% in search.',trsLost:'You lose Top Rated Seller next month.',
  offQ:(u,q,p,o)=>`${u}: "Can you do a better price? I'll take ${q}× ${p} at ${o} each."`,offL:(pr,pc)=>`Listed at ${pr} · the offer is ${pc} lower`,offM:(a,b)=>`Profit per unit: accept ${a} · counter ${b}`,
  offO:(a,b)=>[`✅ Accept ${a}`,`↔ Counter at ${b}`,'✖ Decline'],
  offR:{acc:(q,p,x)=>`Sold ${q} at ${p}. Profit ${x}.`,cOk:(q,p,x)=>`The buyer took ${p}. Sold ${q}, profit ${x}.`,cNo:'The buyer still found it too pricey and left.',full:(q,x)=>`The buyer changed their mind and bought ${q} at the full price! Profit ${x}.`,dec:'The buyer said thanks and left.',late:'No reply in time, so the buyer went to another shop.',noS:'Not enough stock at home (warehouse stock only sells on the platform).'},
  bulkNoHome:'Not enough stock at home for the bulk order (warehouse stock only sells on the platform), so you had to say no.',
  clQ:(u,id,a,pay)=>`${u} says order ${id} (${a}, paid by ${pay}) never arrived. The platform opened a money-back claim.`,clF:'This order was shipped by the Platform Warehouse.',clEv:e=>`Evidence you have: ${e}`,clNone:'none (talk to the courier at pickup)',clLoss:(a,b)=>`If you lose: the buyer gets ${a} back, the platform returns its fees, you lose ${b}.`,
  clO:['📸 Send the handover photo + tracking ID','💸 Refund right away','📞 Call the courier (1 slot)'],
  codT:'COD parcel not delivered',codQ:(u,id,a)=>`${u} says COD order ${id} (${a}) never arrived. They haven't paid, so there is nothing to refund. If it can't be redelivered, the parcel comes back and you pay ₫32k two-way shipping.`,
  codO:['📞 Ask the courier to redeliver (1 slot)','↩ Let it come back'],
  codR:{ok:'The courier set a new time with the buyer and delivered it. Nothing lost.',back:a=>`The parcel is on its way back. Two-way shipping ${a}. Not a lost claim.`,late:'No reply in time, so the parcel came back.'},
  clR:{win:'The platform checked your timestamped handover photo and ruled for you. No money lost.',winF:'The Platform Warehouse has the delivery record, so the platform ruled for you.',lose:(a,b)=>`No handover proof: the buyer got ${a} back and the platform returned its fees, so you lost ${b}. Logged as a lost claim.`,ref:(a,b)=>`Refunded ${a} to the buyer (you lose ${b} after the platform returns its fees). Not a lost claim.`,cOk:'The courier left it next door, picked it up again and delivered it. Claim closed.',cNo:(a,b)=>`The courier can't remember. You refunded ${a} to keep your reputation and lost ${b} (not a lost claim).`,late:'No reply in time, so the platform decided.'},
  pay:{vi:'VíPay',card:'card'}}};
const GX=()=>GLBT[LANG]||GLBT.vi;
const glbK=v=>'₫'+(Math.round(v/100)/10).toString().replace('.',LANG==='vi'?',':'.')+'k';// ₫3,5k / ₫3.5k (money() rounds to whole thousands)
// exception texts for the ticker, the done list and the generic renderer
for(const l of ['vi','en'])if(typeof W21!=='undefined'&&W21[l]&&W21[l].ex){W21[l].ex.offer={t:l==='vi'?'Khách trả giá':'Buyer made an offer',ic:'🤝',d:u=>u,o:[],r:{}};W21[l].ex.claim={t:l==='vi'?'Đảm bảo hoàn tiền':'Money-back claim',ic:'🛡',d:u=>u,o:[],r:{}};if(W21[l].sTabs)W21[l].sTabs.g=GLBT[l].tab}
// ---------- state ----------
function glb(){const g=S.glb||(S.glb={});for(const k of ['fba','xb','xbReg','bb','cl'])if(!g[k]||typeof g[k]!=='object')g[k]=k==='cl'?[]:{};if(!g.mo)g.mo={m:G.month};return g}
function glbMo(){const g=glb();if(g.mo.m!==G.month)g.mo={m:G.month};return g.mo}
const glbOn=()=>!!(S&&G&&LIVEON());
const fbaN=k=>((glb().fba[k])||[]).reduce((a,b)=>a+b.n,0);
function fbaOld(k,m){return((glb().fba[k])||[]).filter(b=>m-b.m>=GLBF.ltM).reduce((a,b)=>a+b.n,0)}
// stock you can sell off the platform or hand-deliver: warehouse stock is excluded (v3.5)
function homeStock(p){try{return p?Math.max(0,p.stock-(S&&S.glb?fbaN(p.key):0)):0}catch(e){return p?Math.max(0,p.stock):0}}
function fbaTake(k,n){const a=glb().fba[k]||[];while(n>0&&a.length){const b=a[0],t=Math.min(n,b.n);b.n-=t;n-=t;if(b.n<=0)a.shift()}glb().fba[k]=a}
function fbaClamp(){const g=glb();for(const p of G.prods){const a=g.fba[p.key];if(!a)continue;let x=fbaN(p.key)-Math.max(0,p.stock);while(x>0&&a.length){const b=a[a.length-1],t=Math.min(x,b.n);b.n-=t;x-=t;if(b.n<=0)a.pop()}}}
const glbXbAct=()=>{const g=glb();return g.xbAct&&g.xbAct.m===G.month?g.xbAct.mk:[]};
const glbTrs=()=>!!(S&&S.glb&&S.glb.trs===G.month);
function glbNeed(k){const P=loProj(),r=(P.rows||[]).find(x=>x.key===k);return Math.max(1,r?r.sold:lastSold()/Math.max(1,G.prods.length))}
// ---------- Buy Now Box ----------
function glbOnTime(){const L=LOs(),last=S.perfL?1-S.perfL.lsr:.95;if(L&&L.arr>=10){const c=1-perfOf(L).lsr;return S.perfL?(c+last)/2:c}return last}
// the comparison card only exists for generic catalog goods (engine PROD keys, PKEYS) that other shops also sell:
// never for the island co-op's exclusive goods (ISLP_KEYS) or for your own brand (brand tier: "register your products")
function glbOwnWhy(p){if(!p)return'';if(typeof ISLP_KEYS!=='undefined'&&ISLP_KEYS.includes(p.key))return'isl';if(!PKEYS.includes(p.key))return'isl';if(tierOf()>=2)return'brand';return''}
function bbCalc(i){const p=G.prods[i];if(!p||p.live>G.month||G.month<2)return null;{const w=glbOwnWhy(p);if(w)return{key:p.key,st:'own',why:w,share:0,f:1,hold:'',you:null,rivals:[],top:null,ref:null,weak:'ok',minP:0,w:wkIdx()}}const m=G.month,R=searchList(i),need=glbNeed(p.key),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const cand=R.org.filter(a=>!a.you&&['local','dist','resell','grey'].includes(a.t)).map(a=>[a,hsh(G.seed+a.n+p.key,Math.floor(m/3))]).sort((x,y)=>x[1]-y[1]),nc=2+(hsh('bn'+G.seed+p.key,m)<.5?1:0),pick=[];
  for(const [a,h] of cand){if(pick.length>=nc)break;if(a.t==='dist'&&hsh('bd'+G.seed+p.key,m)>.35)continue;if(a.t==='grey'&&h>.5)continue;pick.push(a)}
  const sel=pick.map(a=>({n:a.n,t:a.t,price:a.price,rt:a.rt,ot:cl(.9+.09*hsh(a.n+'ot',m)-(a.t==='dist'?.04:a.t==='grey'?.07:0),.7,.995),stk:hsh(a.n+'st'+p.key,wkIdx())<.1?.5:1,ful:hsh(a.n+'fb',Math.floor(m/2))<(a.t==='dist'?.5:a.t==='resell'?.4:.25)?'fba':'self'}));
  const cov=p.stock/need,fb=fbaN(p.key)/need,you={you:1,n:GX().you,price:priceOf(i).pr,rt:starAvg(),ot:glbOnTime(),stk:p.stock<=0?0:cov>=.6?1:cov>=.25?.6:.3,ful:fb>=.5?'fba':'self'};
  // retail price anchor: bulk distributors and grey imports don't set the minimum (v3.5), softer slope 3
  const all=sel.concat([you]),el=all.filter(a=>a.stk>0),ret=el.filter(a=>a.t!=='grey'&&a.t!=='dist'),minP=Math.min(...(ret.length?ret:el.some(a=>a.t!=='grey')?el.filter(a=>a.t!=='grey'):el).map(a=>a.price));
  for(const a of all){a.f={pr:cl(1-GLBB.slope*(a.price/minP-1),0,1),rt:cl((a.rt-4.2)/.75,0,1),ot:cl((a.ot-.85)/.14,0,1),st:a.stk,ful:a.ful==='fba'?1:.5};a.sc=a.stk>0?['pr','rt','ot','st','ful'].reduce((s,k)=>s+GLBB[k]*a.f[k],0):0}
  el.sort((x,y)=>y.sc-x.sc);const top=el[0];let st,share,hold=top?top.n:'';
  if(you.stk<=0){st='oos';share=0;hold=el[0]?el[0].n:''}else if(top.you){const s2=el[1];st=s2&&top.sc-s2.sc<.03?'rot':'hold';share=st==='hold'?.8:.55;if(st==='rot')hold=s2.n}else{st=top.sc-you.sc<.03?'rot':'lose';share=st==='rot'?.45:.12}
  const f=st==='oos'?1:1+GLBB.ls*(share-GLBB.base),ref=top&&!top.you?top:(el[1]||top);
  let weak='ok';if(ref&&!ref.you&&st!=='hold'){const d=['pr','rt','ot','st','ful'].map(k=>[k,GLBB[k]*(ref.f[k]-you.f[k])]).sort((x,y)=>y[1]-x[1]);if(d[0][1]>0)weak=d[0][0]}
  return{key:p.key,st,share,f,hold,you,rivals:sel,top,ref,weak,minP,w:wkIdx()}}
// ---------- demand factors: buy box × fast-delivery badge × cross-border, applied per product through mix() ----------
function glbRefresh(bb){if(!glbOn())return;const g=glb(),m=G.month,ks=glbXbAct(),newW=bb&&S.stage==='day'&&g.bbW!==wkIdx();let ch=false,fs=0,tot=0;fbaClamp();
  G.prods.forEach((p,i)=>{if(p.live>m)return;let r=g.bb[p.key];if(bb||!r||r.m!==m){try{r=bbCalc(i)}catch(e){r=null}if(r){r.m=m;GLBBX[p.key]=r;g.bb[p.key]={m,st:r.st,share:r.share,f:r.f,hold:r.hold,w:r.w};if(newW&&r.st!=='own'){const mo=glbMo();mo.bbN=(mo.bbN||0)+1;if(r.st==='hold')mo.bbH=(mo.bbH||0)+1}}}
    const need=glbNeed(p.key),fb=Math.min(1,fbaN(p.key)/need),xf=1+ks.reduce((a,k)=>a+GLBX[k].d,0),f=Math.round(((r&&r.m===m?r.f:1)*(1+GLBF.conv*fb)*xf)*1e4)/1e4;
    fs+=Math.min(need,fbaN(p.key));tot+=need;if(!p.glb||p.glb.m!==m||p.glb.f!==f){p.glb={m,f};ch=true}});
  g.fsh=tot?Math.min(1,fs/tot):0;if(bb){g.bbW=S.stage==='day'?wkIdx():-1;GLBSIG=glbSig()}if(ch)PROJ=null}
// live box results (full detail for "See why"), and a signature of what the box depends on, so price or stock changes refresh it at once
let GLBBX={},GLBSIG='';
function glbSig(){try{return G.month+'|'+tierOf()+'|'+G.prods.map((p,i)=>p.live<=G.month?priceOf(i).pr+':'+(p.stock>0?1:0)+':'+(fbaN(p.key)>0?1:0):'-').join(',')}catch(e){return''}}
{const _mx=mix;mix=function(s,p){const v=_mx.apply(this,arguments);const g=p&&p.glb;return g&&g.m===s.month&&g.f>0?v*g.f:v}}
setInterval(()=>{try{if(!glbOn()||S.stage!=='day'||$('mg'))return;const g=glb();if(g.bbW!==wkIdx()||glbSig()!==GLBSIG)glbRefresh(true)}catch(e){console.error(e)}},1000);
// ---------- Kho Sàn orders count as packed: they skip your packing capacity and can't be late ----------
let GLBPB=0;
const glbFbaOrd=L=>Math.round((L.arr||0)*((S.glb&&S.glb.fsh)||0));
{const _cs=capSplit;capSplit=function(){const c=_cs.apply(this,arguments);try{if(!GLBPB&&S&&S.glb&&S.glb.fsh&&S.lo&&G&&S.lo.m===G.month){const n=glbFbaOrd(S.lo);if(n>0){c.man+=n;c.all+=n}}}catch(e){}return c}}
function fbaSend(pi,n){const t=GX(),p=G.prods[pi];if(!p)return'';const home=homeStock(p);n=Math.min(n,home);if(n<=0)return t.noHome;const fee=n*GLBF.inb;if(G.cash-estBuy()<fee){toast(T.noCash);return null}if(!use(1))return null;
  G.cash-=fee;const g=glb(),mo=glbMo();(g.fba[p.key]=g.fba[p.key]||[]).push({n,m:G.month});mo.inF=(mo.inF||0)+fee;sfx('tape');glbRefresh(true);hud();save();return t.sent(n,money(fee))}
function fbaPull(pi){const t=GX(),p=G.prods[pi];if(!p)return'';const n=fbaN(p.key);if(!n)return t.noWh;const fee=n*GLBF.rm;if(G.cash-estBuy()<fee){toast(T.noCash);return null}G.cash-=fee;glb().fba[p.key]=[];const mo=glbMo();mo.rmF=(mo.rmF||0)+fee;sfx('tick');glbRefresh(true);hud();save();return t.pulled(n,money(fee))}
// ---------- Top Seller (90 days) ----------
function trsCrit(m){const H=S.perfH||{},ms=[m-2,m-1,m].filter(x=>x>=1&&H[x]),ot=ms.length?ms.reduce((a,x)=>a+(1-H[x].lsr),0)/ms.length:0,ord=G.hist.filter(h=>h.m>=m-2&&h.m<=m).reduce((a,h)=>a+h.sold,0);
  const P=S.pp,q=Math.floor((m-1)/3),tier=P&&P.q===q?P.tier||0:0,pts=P&&P.q===q?P.log.filter(e=>['active','lost','locked'].includes(e.st)).reduce((a,e)=>a+e.n,0):0,cl=(glb().cl||[]).filter(c=>c.m>=m-2&&c.lost).length;
  const c={mon:ms.length>=3,ot:ot>=GLBR.ot,star:starAvg()>=GLBR.star,pen:!tier&&pts<3,cl:cl<=GLBR.cl,ord:ord>=GLBR.ord};return{c,ok:Object.values(c).every(Boolean),v:{mon:ms.length+'/3',ot:pct21(ot),star:(LANG==='vi'?starAvg().toFixed(1).replace('.',','):starAvg().toFixed(1))+'★',pen:tier?(LANG==='vi'?'Cấp ':'Tier ')+tier:pts+(LANG==='vi'?' điểm':(pts===1?' pt':' pts')),cl:cl+'',ord:fmtN(ord)}}}
{const _ya=youAttr;youAttr=function(i){const a=_ya.apply(this,arguments);try{if(glbTrs()){a.boost=(a.boost||1)*1.05;a.trs34=1}}catch(e){}return a}}
// ---------- month settlement (real game only): Kho Sàn fees, cross-border, Top Seller rebate ----------
// what the engine paid you for one delivered unit (payout after platform fees and tax): a returned overseas parcel or a lost claim takes this back
function glbKeep(s,p,eff,d,m){d=d||{};const join=!!(d.join&&CAMP[moy(m||s.month)]),fr=(comOf(s,p)+K.PAY+(join?K.CAMPFEE:0))*(s.vatF||1),vx=d.vx?Math.min(eff*K.VX,K.VXCAP):0;return eff*(1-fr-K.TAX)-vx}
function glbSettle(s,r,m,d){d=d||{};const g=glb(),mo=g.mo&&g.mo.m===m?g.mo:{},rep={m,fbaSold:0,sto:0,lt:0,pick:0,packR:0,xb:{},trsR:0,inF:mo.inF||0,rmF:mo.rmF||0,offN:mo.offN||0,offP:mo.offP||0,clW:mo.clW||0,clL:mo.clL||0,clAmt:mo.clAmt||0,codN:mo.codN||0,codAmt:mo.codAmt||0,bbH:mo.bbH||0,bbN:mo.bbN||0};
  const ks=(g.xbAct&&g.xbAct.m===m)?g.xbAct.mk:[],dsum=ks.reduce((a,k)=>a+GLBX[k].d,0),rate=[10,11,12].includes(moy(m))?GLBF.stoQ4:GLBF.sto,pk=SETUP[s.setup].pack;
  for(const row of r.rows||[]){const k=row.key,b0=fbaN(k),p=s.prods.find(x=>x.key===k)||{cost:0,key:k};
    // Kho Sàn: per-order pick & pack; the engine charged your own box-and-tape cost (SETUP pack) on every sold order, so it is given back for warehouse orders
    if(b0>0){const used=Math.min(row.sold,b0);fbaTake(k,used);rep.fbaSold+=used;rep.pick+=used*GLBF.pick;rep.packR+=used*pk;const b1=fbaN(k);rep.sto+=Math.round((b0+b1)/2)*rate;rep.lt+=fbaOld(k,m)*GLBF.lt}
    // cross-border (SIP): the engine already paid these units at your VND price; here only the per-order service fee and the returns (payout clawed back, the goods stay abroad)
    for(const mk of ks){const X=GLBX[mk],u=Math.floor(row.sold*X.d/(1+dsum)+hsh('xu'+mk+k+G.seed,m));if(u<=0)continue;const nr=Math.floor(u*X.rr+hsh('xr'+mk+k+G.seed,m)),o=rep.xb[mk]||(rep.xb[mk]={n:0,fee:0,ret:0,loss:0,gross:0});
     let c=0;try{c=unit(s,p,row.price,0,false,{vx:!!d.vx,ri:!!d.ri}).contrib}catch(e){}
     o.n+=u;o.fee+=Math.round(u*row.price*X.fee);o.ret+=nr;o.loss+=Math.round(nr*glbKeep(s,p,row.price,d,m));o.gross+=Math.round(u*c)}}
  {const fs=s.prods.filter(p=>p.glb&&p.glb.m===m).map(p=>p.glb.f),bs=s.prods.map(p=>g.bb[p.key]).filter(b=>b&&b.m===m).map(b=>b.f);rep.f=fs.length?Math.round(fs.reduce((a,b)=>a+b,0)/fs.length*1e3)/1e3:1;rep.bbF=bs.length?Math.round(bs.reduce((a,b)=>a+b,0)/bs.length*1e3)/1e3:1;(g.fLog=g.fLog||{})[m]=[rep.bbF,rep.f,rep.bbH||0,rep.bbN||0]}
  fbaClamp();let xbNet=0;for(const mk in rep.xb){const o=rep.xb[mk];o.net=-o.fee-o.loss;xbNet+=o.net}
  if(g.trs===m){let c=0;for(const row of r.rows||[]){const p=s.prods.find(x=>x.key===row.key);if(p)c+=row.netSales*comOf(s,p)}rep.trsR=Math.round(c*.1/1e3)*1e3}
  const cashD=xbNet+rep.trsR-rep.sto-rep.lt-rep.pick+rep.packR;s.cash+=cashD;r.cash=s.cash;if(s.cash<0&&s.over!=='bankrupt')s.over='bankrupt';else if(s.over==='bankrupt'&&s.cash>=0&&s.month<=s.months)s.over=null;const during=rep.offP-rep.inF-rep.rmF-rep.clAmt-rep.codAmt;rep.net=cashD+during;r.profit+=rep.net;r.glb=rep;
  const had=g.trs===m,tc=trsCrit(m);g.trs=tc.ok?m+1:0;rep.trsNext=tc.ok;rep.trsNew=tc.ok&&!had;rep.trsLost=had&&!tc.ok;g.cl=(g.cl||[]).filter(c=>c.m>=m-3);g.rep=rep;g.mo={m:m+1}}
{const _pl=play;play=function(s,d){if(!(typeof S!=='undefined'&&S&&s===G&&LIVEON()))return _pl.apply(this,arguments);const m=s.month;const r=_pl.apply(this,arguments);try{glbSettle(s,r,m,d)}catch(e){console.error(e)}return r}}
// month close: Kho Sàn orders don't count against packing capacity in the engine's late check; then a report block
{const _c=closeMonthR;closeMonthR=function(){const real=!(WPM()>1&&WK()<WPM()&&S.stage!=='closed')&&S.stage!=='closed',m0=G.month;let pb=null;
  if(real&&glbOn()&&S.glb&&S.glb.fsh>0){try{const L=LOs(),X=Math.round(Math.max(L.arr,loProj().sold)*S.glb.fsh);if(X>0){const b=S.d.packBonus||0,c0=packCap();S.d.packBonus=b+1000;const mul=(packCap()-c0)/1000||1;S.d.packBonus=b+X/mul;pb=b;GLBPB=1}}catch(e){if(pb!=null)S.d.packBonus=pb;pb=null;GLBPB=0}}
  try{return _c.apply(this,arguments)}finally{if(pb!=null)S.d.packBonus=pb;GLBPB=0;if(real)try{glbReport(m0)}catch(e){console.error(e)}}}}
function glbReport(m){const g=S.glb,rep=g&&g.rep,sh=document.querySelector('#ui .sheet'),bt=sh&&sh.querySelector('.btns');if(!rep||rep.m!==m||!bt||sh.querySelector('.glbrep'))return;const t=GX(),ln=(a,b,c)=>`<div class="ln ${c||''}"><span>${a}</span><b>${b}</b></div>`,sg=v=>(v>=0?'+':'−')+money(Math.abs(v));
  let h='';if(rep.bbN)h+=`<p class="small">${t.rBB(rep.bbH,rep.bbN)}</p>`;if(rep.fbaSold||rep.inF||rep.sto)h+=`<p class="small">${t.rFba(rep.fbaSold)}</p>`;if(rep.inF)h+=ln(t.rIn,'−'+money(rep.inF));if(rep.rmF)h+=ln(t.rRm,'−'+money(rep.rmF));
  if(rep.pick){const n=rep.fbaSold||1,x=rep.packR-(rep.pick||0);h+=ln(t.rPick(fmtN(rep.fbaSold),glbK(rep.pick/n),glbK((rep.packR||0)/n)),sg(x),x>=0?'pos':'')}
  if(rep.sto)h+=ln(t.rSto,'−'+money(rep.sto));if(rep.lt)h+=ln(t.rLt,'−'+money(rep.lt),'neg');
  for(const mk in rep.xb){const o=rep.xb[mk];h+=ln(t.rXb(t.mk[mk],o.n)+` <small>(${t.rXbD(o.ret)})</small>`,sg(o.net),o.net>=0?'pos':'neg');if(o.gross!=null)h+=`<p class="small">${t.rXbG(sg(o.gross),sg(o.gross+o.net))}</p>`}
  if(rep.offN)h+=ln(t.rOff(rep.offN),sg(rep.offP),'pos');if(rep.clW||rep.clL||rep.clAmt)h+=ln(t.rCl(rep.clW,rep.clL),rep.clAmt?'−'+money(rep.clAmt):'0',rep.clAmt?'neg':'');if(rep.codN)h+=ln(t.rCod(rep.codN),'−'+money(rep.codAmt||0),'neg');if(rep.trsR)h+=ln(t.rTrs,'+'+money(rep.trsR),'pos');
  if(rep.trsNew)h+=`<p class="news">${t.trsNew}</p>`;else if(rep.trsLost)h+=`<p class="small warnc">${t.trsLost}</p>`;if(!h)return;
  (sh.querySelector('.ln.tot')||bt).insertAdjacentHTML('beforebegin',`<details class="rp21 glbrep"${rep.net<0?' open':''}><summary>🌏 ${t.rep} · ${sg(rep.net)}</summary>${h}${ln(t.rTot,sg(rep.net),rep.net>=0?'pos':'neg')}</details>`)}
// cross-border is by invitation (like the big marketplaces\' cross-border programs): the platform invites shops with 6 months of sales and a shop score of 70+. Old saves that already signed up count as invited.
function glbInvOk(){return G.month>=6&&G.rating>=70&&(G.hist||[]).length>=5}
function glbInvite(quiet){const g=glb();if(!g.xbInv&&Object.keys(g.xbReg||{}).length)g.xbInv=G.month;if(g.xbInv||!glbInvOk())return false;g.xbInv=G.month;if(!quiet){try{tick(GX().invNote,'p');setTimeout(()=>toast(GX().invNote),900)}catch(e){}}return true}
// month start: cross-border markets switch on/off, factors refresh
function glbMonthStart(){if(!glbOn())return;const g=glb();glbInvite(false);const mk=g.xbInv&&G.month>=6&&G.rating>=70?Object.keys(GLBX).filter(k=>g.xbReg[k]&&g.xb[k]):[];g.xbAct={m:G.month,mk};if(g.mo.m!==G.month)g.mo={m:G.month};g.bbW=-1;glbRefresh(true)}
{const _n=nextMonth;nextMonth=function(){const r=_n.apply(this,arguments);try{glbMonthStart()}catch(e){console.error(e)}return r}}
// ---------- live-order exceptions: best offer and money-back claims ----------
EXW.offer=1;EXW.claim=.45;
{const _ep=exPool;exPool=function(){const t=_ep.apply(this,arguments);if(G.month>=2)t.push('offer');if(G.month>=3&&G.hist.length)t.push('claim');return t}}
// per-unit profit of an off-list sale, with the Voucher Xtra fee and return insurance you chose this month (v3.5)
function offUnit(pi,price){const p=G.prods[pi];return Math.round(unit(G,p,price,0,false,{vx:!!(D&&D.vx),ri:!!(D&&D.ri)}).contrib)}
// what you actually lose when a prepaid order is refunded: the payout you got (the platform gives its commission and payment fee back)
function glbRefundLoss(pi,price,q){const p=G.prods[pi];if(!p)return price*q;return Math.round(q*glbKeep(G,p,price,D,G.month)/1e3)*1e3}
{const _ae=addEx;addEx=function(L,k,o){const e=_ae.apply(this,arguments);try{if(k==='offer'){const pr=priceOf(e.pi).pr,qi=Math.floor(Math.random()*5),q=[1,1,2,3,5][qi],pc=Math.min(.25,.08+.03*qi+Math.random()*.06);Object.assign(e,{q,pr,pc,off:Math.round(pr*(1-pc)/1e3)*1e3});e.cnt=Math.round((pr+e.off)/2/1e3)*1e3}
  // money-back claims need a prepaid order (wallet or card). About 55% of orders are COD (v21 mkOrder): an undelivered COD parcel just comes back and costs two-way shipping.
  if(k==='claim'){const pr=priceOf(e.pi).pr;e.q=Math.random()<.3?2:1;e.amt=pr*e.q;e.oid='#'+(24000+Math.max(1,G.month-1)*317+1+Math.floor(Math.random()*200));e.fba=Math.random()<((S.glb&&S.glb.fsh)||0)?1:0;
   const r=Math.random();e.pay=r<.55?'cod':r<.85?'vi':'card';if(e.fba&&e.pay==='cod')e.pay='vi';e.cod=e.pay==='cod'?1:0;e.loss=e.cod?GLBCOD:glbRefundLoss(e.pi,pr,e.q)}}catch(x){console.error(x)}return e}}
function glbSell(e,price,q){const p=G.prods[e.pi],L=LOs();if(!p||homeStock(p)<q)return null;const per=offUnit(e.pi,price);p.stock-=q;G.cash+=q*(per+p.cost);L.arr+=q;L.fs=(L.fs||0)+q;const mo=glbMo();mo.offN=(mo.offN||0)+q;mo.offP=(mo.offP||0)+q*per;PROJ=null;return q*per}
const glbLoss=e=>e.loss!=null?e.loss:glbRefundLoss(e.pi,e.amt/(e.q||1),e.q||1);// saves from v3.4 have no e.loss
function glbCodBack(e){const mo=glbMo(),a=GLBCOD;G.cash-=a;mo.codN=(mo.codN||0)+1;mo.codAmt=(mo.codAmt||0)+a;return a}
function glbClaimLose(e,lost){const mo=glbMo(),a=glbLoss(e);G.cash-=a;mo.clAmt=(mo.clAmt||0)+a;if(lost){mo.clL=(mo.clL||0)+1;glb().cl.push({m:G.month,lost:1})}}
function glbClaimWin(){const mo=glbMo();mo.clW=(mo.clW||0)+1;glb().cl.push({m:G.month,lost:0})}
// v21 wholesale (bulk) enquiries: only stock at home counts, both when the enquiry appears and when you sell (warehouse stock only sells on the platform)
{const _sp=spawnEx;spawnEx=function(){const cut=[];try{if(S&&S.glb&&S.glb.fba)for(const p of G.prods){const w=Math.min(Math.max(0,p.stock),fbaN(p.key));if(w>0){p.stock-=w;cut.push([p,w])}}}catch(e){}try{return _sp.apply(this,arguments)}finally{for(const [p,w] of cut)p.stock+=w}}}
{const _eb=exResolve;exResolve=function(e,i){if(e&&e.k==='bulk'&&i!==2){const p=G.prods[e.pi];if(p&&p.stock>=e.q&&homeStock(p)<e.q){_eb.call(this,e,2);const msg=GX().bulkNoHome;e.res=msg;return msg}}return _eb.apply(this,arguments)}}
const glbEvOk=()=>{try{const v=evHave();return v.includes('hand')||v.includes('call')}catch(e){return false}};
function glbResolve(e,i){const L=LOs(),t=GX();let msg='';const done=()=>{e.done=1;e.res=msg;L.ex=L.ex.filter(x=>x!==e);L.done.unshift(e);L.done=L.done.slice(0,6)};
  if(e.k==='offer'){const R=t.offR,p=G.prods[e.pi];if(i==null)i=offUnit(e.pi,e.off)>=offUnit(e.pi,e.pr)*.5?0:1;
    if(i!==2&&(!p||homeStock(p)<e.q)){msg=R.noS;done();hud();save();return msg}
    if(i===0){const x=glbSell(e,e.off,e.q);msg=R.acc(e.q,money(e.off),money(x));sfx('cash')}
    else if(i===1){if(Math.random()<Math.max(.35,.72-(e.pc-.08)*1.6)){const x=glbSell(e,e.cnt,e.q);msg=R.cOk(e.q,money(e.cnt),money(x));sfx('cash')}else{msg=R.cNo;sfx('tick')}}
    else{if(Math.random()<.22&&p&&homeStock(p)>=e.q){const x=glbSell(e,e.pr,e.q);msg=R.full(e.q,money(x));sfx('good')}else msg=R.dec}}
  else if(e.cod){const R=t.codR;if(i==null)i=1;
    if(i===0){if(!use(1))return undefined;evGet('call');if(Math.random()<.7){msg=R.ok;sfx('good')}else{msg=R.back(money(glbCodBack(e)));sfx('miss')}}
    else{msg=R.back(money(glbCodBack(e)));sfx('tick')}}
  else{const R=t.clR,A=money(e.amt),B=money(glbLoss(e));if(i==null)i=0;
    if(e.fba&&i!==1){glbClaimWin();msg=R.winF;sfx('good')}
    else if(i===0){if(glbEvOk()){glbClaimWin();msg=R.win;sfx('good')}else{glbClaimLose(e,1);msg=R.lose(A,B);sfx('miss')}}
    else if(i===1){glbClaimLose(e,0);msg=R.ref(A,B)}
    else{if(!use(1))return undefined;evGet('call');if(Math.random()<.75){glbClaimWin();msg=R.cOk;sfx('good')}else{glbClaimLose(e,0);msg=R.cNo(A,B)}}}
  done();hud();save();return msg}
{const _er=exResolve;exResolve=function(e,i){if(e&&(e.k==='offer'||e.k==='claim'))return glbResolve(e,i);return _er.apply(this,arguments)}}
{const _ee=expireEx;expireEx=function(L,final){try{const t=GX();for(const e of [...L.ex]){if(e.k!=='offer'&&e.k!=='claim')continue;if(!final&&L.u<e.due)continue;let msg;
  if(e.k==='offer')msg=t.offR.late;else if(e.cod)msg=t.codR.late+' '+t.codR.back(money(glbCodBack(e)));else if(e.fba||glbEvOk()){glbClaimWin();msg=t.clR.late+' '+(e.fba?t.clR.winF:t.clR.win)}else{glbClaimLose(e,1);msg=t.clR.late+' '+t.clR.lose(money(e.amt),money(glbLoss(e)))}
  e.done=2;e.res=msg;L.ex=L.ex.filter(x=>x!==e);L.done.unshift(e);L.done=L.done.slice(0,6)}}catch(x){console.error(x)}return _ee.apply(this,arguments)}}
function glbExCard(L,e){const t=GX(),w=W(),X=e.cod?{ic:'↩',t:t.codT}:w.ex[e.k],left=Math.ceil((e.due-L.u)*WPM()-1e-6),p=G.prods[e.pi]||P0();let d,o;
  if(e.k==='offer'){const a=offUnit(e.pi,e.off),b=offUnit(e.pi,e.cnt),sg=v=>(v>=0?'+':'−')+money(Math.abs(v));d=`${t.offQ(e.u,e.q,pn(p.key),money(e.off))}<br><small>${t.offL(money(e.pr),Math.round(e.pc*100)+'%')}</small><br><small>${t.offM(sg(a),sg(b))}</small>`;o=t.offO(money(e.off),money(e.cnt))}
  else if(e.cod){d=t.codQ(e.u,e.oid,money(e.amt));o=t.codO}
  else{let ev=[];try{ev=evHave().filter(k=>k==='hand'||k==='call').map(k=>PX().ev[k])}catch(x){}d=`${t.clQ(e.u,e.oid,money(e.amt),t.pay[e.pay]||t.pay.vi)}${e.fba?`<br><small>${t.clF}</small>`:`<br><small>${t.clEv(ev.length?ev.join(' · '):t.clNone)}</small><br><small>${t.clLoss(money(e.amt),money(glbLoss(e)))}</small>`}`;o=t.clO}
  return`<div class="sax sax-${e.k}"><div class="saxh"><b>${X.ic} ${X.t}</b><small>${w.exLeft(left)}</small></div><p>${d}</p><div class="saxo">${o.map((x,i)=>`<button data-ex="${e.id}:${i}">${x}</button>`).join('')}</div></div>`}
{const _se=saEx;saEx=function(L){const mine=L.ex.filter(e=>e.k==='offer'||e.k==='claim');if(!mine.length)return _se.apply(this,arguments);const h=mine.map(e=>glbExCard(L,e)).join(''),rest=L.ex.filter(e=>!mine.includes(e));if(!rest.length)return h+saDone(L);const keep=L.ex;L.ex=rest;let o='';try{o=_se.call(this,L)}finally{L.ex=keep}return h+o}}
// ---------- Seller Hub tab ----------
let GLBS='bb';
function glbBody(){const t=GX(),m=G.month,sub=['bb','fba','xb','trs'];let h=`<div class="glbsub">${sub.map(k=>`<button class="mini${GLBS===k?' on':''}" data-glbs="${k}">${t.sub[k]}</button>`).join('')}</div>`;
  const live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=m),sg=v=>(v>=0?'+':'−')+Math.abs(Math.round(v*100))+'%';
  if(GLBS==='bb'){h+=glbHelp(t.bbHelp,'bb');if(m<2)return h+`<p class="small warnc">${t.lock2}</p>`;
    glbRefresh(true);// header, "See why" and the demand factor all come from the same live result
    for(const [p,i] of live){const r=GLBBX[p.key]&&GLBBX[p.key].m===m?GLBBX[p.key]:bbCalc(i);if(!r)continue;
      if(r.st==='own'){h+=`<div class="pcard glbbb own"><b>${pn(p.key)}</b><p class="small"><b>${t.st.own}</b></p><p class="small">${t.ownW[r.why]||''}</p></div>`;continue}
      const st=r.st==='hold'?t.st.hold:r.st==='rot'?t.st.rot(r.hold):r.st==='lose'?t.st.lose(r.hold):t.st.oos;
      const ks=['pr','rt','ot','st','ful'],ref=r.ref&&!r.ref.you?r.ref:null,val=(a,k)=>k==='pr'?money(a.price):k==='rt'?a.rt.toFixed(1)+'★':k==='ot'?pct21(a.ot):k==='st'?(a.stk>=1?'✓':a.stk>0?'~':'✗'):(a.ful==='fba'?t.fbaL:t.selfL);
      h+=`<div class="pcard glbbb ${r.st}"><b>${pn(p.key)}</b><p class="small"><b>${st}</b> · ${t.sellers(r.rivals.length+1)}</p><p class="small glbeff">${t.eff(sg(r.f-1))}</p><p class="small">${t.share(Math.round(r.share*100)+'%')}</p>
       <details><summary class="small">${t.more}</summary><table class="glbt"><tr><th></th><th>${t.you}</th>${ref?`<th>${ref.n}</th>`:''}</tr>${ks.map(k=>`<tr><td>${t.f[k]}</td><td>${val(r.you,k)}</td>${ref?`<td>${val(ref,k)}</td>`:''}</tr>`).join('')}<tr><td>${t.score}</td><td><b>${Math.round(r.you.sc*100)}</b></td>${ref?`<td><b>${Math.round(ref.sc*100)}</b></td>`:''}</tr></table>
       <p class="small warnc">→ ${r.weak==='pr'?t.tip.pr(pct21(Math.max(0,r.you.price/Math.max(1,ref?ref.price:r.minP)-1))):t.tip[r.weak]}</p></details></div>`}}
  else if(GLBS==='fba'){const pk=SETUP[G.setup].pack,pick=GLBF.pick,sgm=v=>(v>=0?'+':'−')+money(Math.abs(v));h+=glbHelp(t.fbaHelp(glbK(pk),glbK(pick)),'fba');if(m<2)return h+`<p class="small warnc">${t.lock2}</p>`;let sto=0,lt=0;const rate=[10,11,12].includes(cal())?GLBF.stoQ4:GLBF.sto,bat=GLBBAT[Math.min(2,Math.max(0,tierOf()))];
    for(const [p,i] of live){const w=fbaN(p.key),home=homeStock(p),old=fbaOld(p.key,m),cov=Math.min(1,w/glbNeed(p.key));sto+=w*rate;lt+=old*GLBF.lt;
      h+=`<div class="pcard"><b>${pn(p.key)}</b><div class="ln"><span>${t.home}</span><b>${fmtN(home)}</b></div><div class="ln"><span>${t.wh}</span><b>${fmtN(w)}${old?` <small class="neg">(${fmtN(old)} ${t.old})</small>`:''}</b></div>${w?`<p class="small">⚡ ${t.cover(Math.round(cov*100)+'%')}</p>`:''}
       <div class="glbsub">${bat.map(n=>`<button class="mini" data-glbsend="${i}:${n}" ${home<1?'disabled':''}>+${n}</button>`).join('')}<button class="mini" data-glbpull="${i}" ${w?'':'disabled'}>${t.pull}</button></div><p class="small">${t.send} · ₫${GLBF.inb/1e3}k/${LANG==='vi'?'món':'unit'}</p></div>`}
    h+=`<p class="small">${t.perOrd(glbK(pick),glbK(pk),(pk-pick>=0?'+':'−')+glbK(Math.abs(pk-pick)))}</p><p class="small">${t.monthN(fmtN(Math.round(glbNeed2()*((glb().fsh)||0))))}</p><p class="small">${t.stoNow(money(sto),lt?money(lt):'')}</p>`}
  else if(GLBS==='xb'){h+=glbHelp(t.xbHelp,'xb');const g=glb();glbInvite(false);if(!g.xbInv)return h+`<p class="small warnc">${t.lock6}</p>`;const ok=G.rating>=70,act=glbXbAct(),i0=live.length?live[0][1]:0,pr0=live.length?priceOf(i0).pr:0,dec=v=>LANG==='vi'?v.toFixed(1).replace('.',','):v.toFixed(1);
    h+=`<p class="small pos">${t.inv(typeof moy==='function'?moy(g.xbInv):g.xbInv)}</p>`;if(!ok)h+=`<p class="small warnc">${t.lowR}</p>`;
    for(const k in GLBX){const X=GLBX[k],on=act.includes(k),reg=g.xbReg[k],want=!!g.xb[k],e=glbXbEst(k),sgm=v=>(v>=0?'+':'−')+money(Math.abs(v));
      h+=`<div class="pcard glbxb${on?' on':''}"><b>${k==='sg'?'🇸🇬':'🇲🇾'} ${t.mk[k]}</b>${on?` <small class="pos">· ${t.act}</small>`:reg&&want?` <small>· ${t.wait}</small>`:''}${on&&!want?` <small class="neg">· ${t.stop}</small>`:''}
       <div class="ln"><span>${t.dem}</span><b>+${Math.round(X.d*100)}%</b></div>${pr0?`<div class="ln"><span>${t.buyer}</span><b>${t.buyerV(X.cur+dec(pr0*(1+X.mk)/X.rate),Math.round(X.mk*100)+'%')}</b></div>`:''}<div class="ln"><span>${t.get}</span><b>${t.getV}</b></div>
       <div class="ln"><span>${t.fee}</span><b>${Math.round(X.fee*100)}%</b></div><div class="ln"><span>${t.ship}</span><b>${t.shipD(X.ship)}</b></div><div class="ln"><span>${t.ret}</span><b>~${Math.round(X.rr*100)}%</b></div>
       <p class="glbest ${e.net>=0?'pos':'neg'}"><b>${t.est}: ${t.estV(fmtN(e.n),sgm(e.net))}</b></p><p class="small">${t.estN}</p>
       <div class="btns"><button class="mini${want?' on':''}" data-glbxb="${k}" ${ok?'':'disabled'}>${!reg?t.reg:want?t.on:t.off}</button></div></div>`}
    h+=`<p class="small">${t.next}</p>`}
  else{const tc=trsCrit(m),on=glbTrs(),cl=(glb().cl||[]).filter(c=>c.m>=m-2);h+=`<div class="pcard glbtrs${on?' on':''}"><b>⭐ ${t.trsN}</b>${glbHelp(t.trsHelp,'trs')}<p class="small"><b>${on?t.trsOn:t.trsOff}</b></p>
     ${Object.keys(t.crit).map(k=>`<div class="ln ${tc.c[k]?'pos':'neg'}"><span>${tc.c[k]?'✓':'✗'} ${t.crit[k]}</span><b>${tc.v[k]}</b></div>`).join('')}</div>
     <div class="pcard"><b>🛡 ${t.clN}</b><p class="small">${t.clHelp}</p><p class="small">${t.clStat(cl.filter(c=>!c.lost).length,cl.filter(c=>c.lost).length)}</p></div>`}
  return h}
const glbHelp=(x,k)=>`<details class="glbhelp"><summary class="small">ℹ ${GX().sum[k]} · <u>${GX().how}</u></summary><p class="small">${x}</p></details>`;
const glbNeed2=()=>{const P=loProj();return P&&P.sold||0};
// estimated extra orders and extra profit per month for one cross-border market, at current prices and projected sales (shown before you spend the slot)
function glbXbEst(k){const X=GLBX[k],act=glbXbAct(),dsum=act.reduce((a,x)=>a+GLBX[x].d,0),P=loProj();let n=0,net=0;
  G.prods.forEach((p,i)=>{if(p.live>G.month)return;const row=(P.rows||[]).find(r=>r.key===p.key);if(!row||!row.sold)return;const u=row.sold*X.d/(1+dsum),pr=priceOf(i).pr;n+=u;net+=u*(offUnit(i,pr)-pr*X.fee-X.rr*glbKeep(G,p,pr,D,G.month))});
  return{n:Math.round(n),net:Math.round(net/1e4)*1e4}}
function glbBind(){const go=m=>{SAMSG=m||'';sellerApp('g')};document.querySelectorAll('[data-glbs]').forEach(b=>b.onclick=()=>{sfx('tick');GLBS=b.dataset.glbs;go()});
  document.querySelectorAll('[data-glbsend]').forEach(b=>b.onclick=()=>{const [i,n]=b.dataset.glbsend.split(':').map(Number),m=fbaSend(i,n);if(m!==null)go(m)});
  document.querySelectorAll('[data-glbpull]').forEach(b=>b.onclick=()=>{const m=fbaPull(+b.dataset.glbpull);if(m!==null)go(m)});
  document.querySelectorAll('[data-glbxb]').forEach(b=>b.onclick=()=>{const k=b.dataset.glbxb,g=glb(),t=GX();if(!g.xbInv)return toast(t.noInv);if(G.rating<70)return toast(t.lowR);if(!g.xbReg[k]){if(!use(1))return;g.xbReg[k]=1;g.xb[k]=true;sfx('good');save();return go(t.regd(t.mk[k]))}g.xb[k]=!g.xb[k];sfx('tick');save();go()})}
function glbTab(msg){const bar=document.querySelector('.ph.sa .satabs');if(!bar)return;if(!bar.querySelector('[data-sat="g"]')){bar.insertAdjacentHTML('beforeend',`<button class="sat${SAT==='g'?' on':''}" data-sat="g">${GX().tab}</button>`);bar.querySelector('[data-sat="g"]').onclick=()=>{sfx('tick');sellerApp('g')}}
  if(SAT!=='g')return;bar.querySelectorAll('.sat').forEach(b=>b.classList.toggle('on',b.dataset.sat==='g'));if(!glbOn())return;const body=bar.parentNode;while(bar.nextSibling)bar.nextSibling.remove();
  body.insertAdjacentHTML('beforeend',(msg?`<div class="samsg">${msg}</div>`:'')+glbBody());glbBind()}
{const _sa=sellerApp;sellerApp=function(tab){const msg=SAMSG;const r=_sa.apply(this,arguments);try{glbTab(msg)}catch(e){console.error(e)}return r}}
// orders tab: how many orders Kho Sàn ships for you
{const _so=saOrders;saOrders=function(L){const h=_so.apply(this,arguments);try{const n=glbFbaOrd(L);if(n>0){const t=LANG==='vi'?`⚡ Kho Sàn tự đóng và giao ${fmtN(n)} đơn (không tính vào sức đóng gói của bạn).`:`⚡ The Platform Warehouse packed and shipped ${fmtN(n)} orders for you (not counted in your packing capacity).`,k=h.indexOf('<div class="satl">');return k>0?h.slice(0,k)+`<p class="small pos">${t}</p>`+h.slice(k):h+`<p class="small pos">${t}</p>`}}catch(e){}return h}}
// search app: who holds the Buy Now Box for this product
{const _sr=searchApp;searchApp=function(i,tt){const r=_sr.apply(this,arguments);try{if(!glbOn()||G.month<2)return r;const p=G.prods[SRI];if(!p)return r;const t=GX();glbRefresh(true);const s0=GLBBX[p.key],s=s0&&s0.m===G.month?s0:bbCalc(SRI);const sum=document.querySelector('.ph.sr .srsum')||document.querySelector('.srsum');
  if(s&&s.st!=='own'&&sum&&!document.querySelector('.glbsr')){const st=s.st==='hold'?t.st.hold:s.st==='rot'?t.st.rot(s.hold):s.st==='lose'?t.st.lose(s.hold):t.st.oos,sg=v=>(v>=0?'+':'−')+Math.abs(Math.round(v*100))+'%';sum.insertAdjacentHTML('afterend',`<div class="pcard glbsr ${s.st}"><b>🛒 ${t.sub.bb}</b><p class="small">${st}</p><p class="small">${t.eff(sg(s.f-1))}</p><button class="mini" id="glbsrgo">${t.more}</button></div>`);
   const b=$('glbsrgo');if(b)b.onclick=()=>{sfx('tick');GLBS='bb';sellerApp('g')}}
  const you=document.querySelector('.srr.you .srin p');if(you&&glbTrs()&&!you.querySelector('.glbtag'))you.insertAdjacentHTML('afterbegin',`<em class="srtr glbtag">${t.trsTag}</em> `);
  if(you&&fbaN(p.key)>0&&!you.querySelector('.glbfb'))you.insertAdjacentHTML('afterbegin',`<em class="srxb glbfb">⚡</em> `)}catch(e){console.error(e)}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>.glbsub{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}.glbsub button.mini{font-size:12px!important;padding:3px 7px!important;margin:0!important;min-height:0!important}.glbsub button.on,.glbxb button.on{background:var(--riso-red,#d8342c)!important;color:#fff!important}
.glbbb,.glbxb,.glbtrs{border-left:5px solid #c9a06a}.glbbb.hold,.glbsr.hold,.glbxb.on,.glbtrs.on{border-left-color:#3f9a5a}.glbbb.lose,.glbsr.lose,.glbbb.oos,.glbsr.oos{border-left-color:#c0392b}.glbbb.rot,.glbsr.rot{border-left-color:#e8a54b}.glbbb.own{border-left-color:#5a7fb0}.glbeff b{font-size:14px}.glbest{margin:4px 0 0;font-size:14px}.glbsr{border-left:5px solid #c9a06a}
.phbody .glbbb .ln,.phbody .glbxb .ln,.phbody .glbtrs .ln,.phbody .pcard .ln{font-size:13px}.glbt{width:100%;border-collapse:collapse;font-size:12px;margin:4px 0;table-layout:fixed}.glbt td,.glbt th{padding:2px 3px;border-bottom:1px dashed #c9a06a;text-align:left;overflow-wrap:anywhere}.glbt th{font-size:11px}
.glbhelp{margin:0 0 6px}.glbhelp summary{cursor:pointer}.glbhelp p{margin:4px 0}.rp21.glbrep .ln{font-size:15px!important}.glbrep p.small{font-size:15px}.glbrep small{font-size:11px}.glbxb .btns{margin-top:4px}.glbxb .btns button.mini{font-size:13px!important;padding:4px 10px!important;min-height:0!important;margin:0!important;width:auto!important}</style>`);

