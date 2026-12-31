// ===== v3.3: rebuild the town once every v3.3 file has loaded (owner: PM) =====
try{MAPS.town=buildTown(MAPS.town.tier||0);bake(MAPS.town)}catch(e){console.error(e)}
// PM integration: pixel icons for the new Phố Mới symbols, and lines for the four new locals
try{Object.assign(PXI,{fuel:['.kkkkk....','.kRRRk.kk.','.krrrk..k.','.kwwwk..k.','.krrrk.kk.','.krrrkk...','.krrrk....','.krrrk....','kkkkkkk...','..........'],
 post:['..........','kkkkkkkkkk','kyyyyyyyyk','kykkkkkkyk','kyyyyyyyyk','kyyyykkkyk','kyyyyyyyyk','kkkkkkkkkk','...kk.....','...kk.....'],
 atm:['kkkkkkkkkk','kSSSSSSSSk','kSllllllSk','kSllllllSk','kSSSSSSSSk','kSkkkkkkSk','kSSSSSSSSk','kSSgggSSSk','kSSSSSSSSk','kkkkkkkkkk'],
 cookie:['..kkkkk...','.koooook..','kooNooook.','koooooNok.','kooNooook.','kooooNook.','koNoooook.','.koooook..','..kkkkk...','..........'],
 rocket:['....kk....','...kwwk...','...kwwk...','..kwllwk..','..kwwwwk..','..kwwwwk..','.kkwwwwkk.','.krkwwkrk.','.k.kyyk.k.','....kk....']});
 Object.assign(EMAP,{'⛽':'fuel','📮':'post','🏧':'atm','🍪':'cookie','🚀':'rocket'})}catch(e){}
{const _pc=typeof phoMoiChat==='function'?phoMoiChat:null;if(_pc)phoMoiChat=function(id){const L={vi:{ped1:['Chị Thảo: "Bữa nay bưu cục đông quá trời, ai cũng gửi hàng sale."','Chị Thảo: "Em bán gì trên mạng vậy? Chị đặt thử một món nha."'],ped2:['Chú Năm: "Đường mới rộng ghê, chạy xe máy đã thiệt."','Chú Năm: "Hồi đó chỗ này toàn ruộng rau muống đó con."'],ped3:['Anh Khoa (đang chạy bộ): "Sáng nào cũng chạy một vòng đại lộ!"','Anh Khoa: "Shop em có bán đồ thể thao hông?"'],ped4:['Cô Lan: "Chung cư này nhiều người đặt hàng online lắm, con chịu khó giao nhanh là có mối."','Cô Lan: "Tiệm tiện lợi kia mở 24 giờ, khuya đói thì ghé."']},
 en:{ped1:['Thảo: "The post office is packed today, everyone\'s shipping their sale orders."','Thảo: "What do you sell online? I\'ll try ordering something."'],ped2:['Uncle Năm: "This new road is so wide, a dream on a motorbike."','Uncle Năm: "This was all water-spinach fields back in the day."'],ped3:['Khoa (jogging): "One lap of the avenue every morning!"','Khoa: "Does your shop sell sportswear?"'],ped4:['Lan: "Lots of people in these apartments order online. Deliver fast and they\'ll be regulars."','Lan: "The mart over there is open 24 hours, handy when you\'re hungry late."']}};
 const t=(L[LANG]||L.vi)[id];if(t)return[t[Math.floor(Math.random()*t.length)]];return _pc.apply(this,arguments)}}
// QA B1: on phones the action button sat under the bottom toolbar; lift it above
document.head.insertAdjacentHTML('beforeend','<style>@media (max-width:620px){#act{bottom:122px!important;right:8px!important;max-width:calc(100vw - 16px);z-index:5}}</style>');
// QA B2: keep a clear walk from the avenue to the apartment lobby along row 19
{const _bt=buildTown;buildTown=function(){const m=_bt.apply(this,arguments);try{if(m.W>=80)for(let x=64;x<=72;x++)m.solid[19][x]=false}catch(e){}return m}}
try{if(MAPS.town.W>=80){for(let x=64;x<=72;x++)MAPS.town.solid[19][x]=false}}catch(e){}
