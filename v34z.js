// ===== v3.4 final: rebuild the town once after every file has loaded (owner: PM) =====
try{MAPS.town=buildTown(MAPS.town.tier||0);bake(MAPS.town)}catch(e){console.error(e)}
