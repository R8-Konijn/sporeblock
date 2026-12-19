// Credits to FryoKnightfor parts of this file, and the suggestion of adding CEI in SporeBlock

import crafttweaker.api.ingredient.IIngredient;
import crafttweaker.api.recipe.replacement.Replacer;
import crafttweaker.api.tag.type.KnownTag;
import crafttweaker.api.item.ItemDefinition;
import crafttweaker.api.recipe.replacement.type.ModsFilteringRule;

// Printer
craftingTable.remove(<item:create_enchantment_industry:printer>);
//Todo

// Experience Cake Base
<recipetype:create:milling>.removeByName("create_enchantment_industry:compacting/experience_cake_base");
<recipetype:create:compacting>.addJsonRecipe("new_experience_cake_base", {type: "create:compacting", results: [{id: "create_enchantment_industry:experience_cake_base"}], ingredients: [{tag: "c:eggs"}, {item: "kubejs:fungal_scales"},{item: "create_enchantment_industry:super_experience_nugget"}]});

// Blaze Forger recipe
smithing.removeByName("create_enchantment_industry:smithing/blaze_forger");
<recipetype:create:item_application>.addJsonRecipe("new_blaze_forger", {type: "create:item_application", results: [{id: "create_enchantment_industry:blaze_forger"}], ingredients: [{item: "create:blaze_burner"}, {item: "minecraft:anvil"}]});

// Experience Lantern
craftingTable.remove(<item:create_enchantment_industry:experience_lantern>);
craftingTable.addShaped("experience_lantern", <item:create_enchantment_industry:experience_lantern>, [[<item:minecraft:air>, <item:create:experience_block>, <item:minecraft:air>], [<item:minecraft:air>, <tag:item:minecraft:wool>,<item:minecraft:air>], [<item:minecraft:air>,<item:create:copper_casing>,<item:minecraft:air>]]);

//Exp hatch
craftingTable.addShapeless("exp_hatch", <item:create_enchantment_industry:experience_hatch>, [<item:create:item_hatch>]);