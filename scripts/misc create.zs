//Woodcutting
<recipetype:create:cutting>.addJsonRecipe("create/cutting/decayed_log", {type: "create:cutting", processing_time: 50, results: [{id: "kubejs:stripped_rotten_log"}], ingredients: [{item: "spore:rotten_log"}]});

//Wrench
craftingTable.remove(<item:create:wrench>);
craftingTable.addShaped("create/wrench", <item:create:wrench>, [[<tag:item:c:plates/copper>, <tag:item:c:plates/copper>], [<tag:item:c:plates/copper>, <item:create:cogwheel>], [<item:minecraft:air>, <tag:item:c:rods/wooden>]]);

//Goggles
craftingTable.remove(<item:create:goggles>);
craftingTable.addShaped("create/goggles", <item:create:goggles>, [[<item:minecraft:air>, <tag:item:c:strings>, <item:minecraft:air>], [<tag:item:c:glass_blocks>, <tag:item:c:plates/copper>, <tag:item:c:glass_blocks>]]);

//Chute
craftingTable.remove(<item:create:chute>);
craftingTable.addShaped("create/chute", <item:create:chute>*3, [[<item:create:andesite_alloy>, <item:minecraft:air>, <item:create:andesite_alloy>],[<item:create:andesite_alloy>, <item:minecraft:air>, <item:create:andesite_alloy>]]);

//Hooper
craftingTable.remove(<item:minecraft:hopper>);
craftingTable.addShaped("minecraft/hopper", <item:minecraft:hopper>, [[<item:create:andesite_alloy>, <item:minecraft:air>, <item:create:andesite_alloy>],[<item:create:andesite_alloy>, <item:minecraft:chest>, <item:create:andesite_alloy>], [<item:minecraft:air>,<item:create:andesite_alloy>,<item:minecraft:air>]]);

//Guardian Beam Defense
<recipetype:create:mechanical_crafting>.remove(<item:creategbd:basic_laser_turret>);
<recipetype:create:mechanical_crafting>.remove(<item:creategbd:advanced_laser_turret>);

craftingTable.addShaped("basic_laser_turret", <item:creategbd:basic_laser_turret>, [[<tag:item:c:glass_blocks>, <tag:item:c:glass_blocks>, <tag:item:c:glass_blocks>], [<tag:item:c:glass_blocks>, <item:create:electron_tube> ,<tag:item:c:glass_blocks>], [<item:spore:armor_fragment>,<item:create:shaft>,<item:spore:armor_fragment>]]);

<recipetype:create:mechanical_crafting>.addJsonRecipe("create/mechanical_crafting/advanced_laser_turret", {
  type: "create:mechanical_crafting", 
  accept_mirrored: false, 
  category: "misc", 
  key: {
    G: {tag: "c:glass_blocks"},
    E: {item: "create:electron_tube"},
    B: {item: "kubejs:fungal_scales"},
    A: {item: "create_enchantment_industry:super_experience_nugget"},
    S: {item: "create:shaft"}
    }, 
  pattern: [
    "GGGGG",
    "GEEEG",
    "BASAB"
  ],
  result: {
    count: 1, 
    id: "creategbd:advanced_laser_turret"},
  show_notification: false}
);

<recipetype:create:crushing>.addJsonRecipe("create/crushing/basic_laser_recycling", {type: "create:crushing", processing_time: 200, results: [{id: "spore:armor_fragment", count: 1},{id: "spore:armor_fragment", count: 1, chance: 0.5},{id: "create:electron_tube", count: 1, chance: 0.5}, {id: "create:shaft", count: 1, chance: 0.4}], ingredients: [{item: "creategbd:basic_laser_turret"}]});

//Timer
craftingTable.addShaped("create/crafting/logistics/pulse_timer", <item:create:pulse_timer>, [[<item:spore:nerves>, <tag:item:c:plates/brass>, <item:minecraft:redstone_torch>], [<tag:item:c:stones>, <tag:item:c:stones>, <tag:item:c:stones>]]);

//Cleanup
<recipetype:create:crushing>.removeByName("create:crushing/diorite_recycling");
<recipetype:create:crushing>.removeByName("create:crushing/tuff_recycling");
<recipetype:create:crushing>.removeByName("create:crushing/ochrum_recycling");
<recipetype:create:splashing>.removeByName("create:splashing/gravel");

//Ice
<recipetype:create:deploying>.addJsonRecipe("ice_1", {type: "create:deploying", results: [{id: "minecraft:packed_ice"}], ingredients: [{item: "minecraft:ice"}, {item: "kubejs:fungal_scales"}]});

<recipetype:create:deploying>.addJsonRecipe("ice_2", {type: "create:deploying", results: [{id: "minecraft:blue_ice"}], ingredients: [{item: "minecraft:packed_ice"}, {item: "kubejs:fungal_scales"}]});

<recipetype:create_dragons_plus:freezing>.removeByName("create_dragons_plus:freezing/blue_ice_from_packed_ice");

//Recycling books
<recipetype:create:crushing>.addJsonRecipe("create/crushing/enchanted_book_recycling", {type: "create:crushing", processing_time: 200, results: [{id: "minecraft:leather", count: 1},{id: "create:experience_nugget", count: 4},{id: "create_enchantment_industry:super_experience_nugget", count: 2, chance: 0.5}, {id: "create_enchantment_industry:super_experience_nugget", count: 2, chance: 0.5}], ingredients: [{item: "minecraft:enchanted_book"}]});