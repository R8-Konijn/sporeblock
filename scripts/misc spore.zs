import crafttweaker.api.ingredient.IIngredient;
import crafttweaker.api.recipe.replacement.Replacer;
import crafttweaker.api.recipe.replacement.type.ModsFilteringRule;

craftingTable.addShaped("tendons_to_string", <item:minecraft:string>, [[<item:spore:tendons>]]);

craftingTable.remove(<item:spore:compound_plate>);
Replacer.create().replace<IIngredient>(<recipecomponent:crafttweaker:input/ingredients>,<item:spore:compound_plate>,<item:create:iron_sheet>).filter(ModsFilteringRule.of(["spore"])).execute();

//Stairs
craftingTable.addShaped("decayed_stairs", <item:spore:rotten_stair>*4, [[<item:spore:rotten_planks>, <item:minecraft:air>, <item:minecraft:air>], [<item:spore:rotten_planks>, <item:spore:rotten_planks>, <item:minecraft:air>],
[<item:spore:rotten_planks>, <item:spore:rotten_planks>, <item:spore:rotten_planks>]]);

<tag:item:minecraft:stairs>.add(<item:spore:rotten_stair>);
<tag:item:minecraft:wooden_stairs>.add(<item:spore:rotten_stair>);

<tag:block:minecraft:stairs>.add(<block:spore:rotten_stair>);
<tag:block:minecraft:wooden_stairs>.add(<block:spore:rotten_stair>);

//Lab blocks recipe buff
craftingTable.remove(<item:spore:lab_block>);

craftingTable.addShaped("lab_blocks", <item:spore:lab_block> * 32, [[<item:minecraft:air>, <item:create:iron_sheet>, <item:minecraft:air>], [<item:create:iron_sheet>, <item:minecraft:air>, <item:create:iron_sheet>], [<item:minecraft:air>, <item:create:iron_sheet>, <item:minecraft:air>]]);

//Milky Sack
<recipetype:create:mixing>.addJsonRecipe("milk_mixing", {type: "create:mixing", results: [{id: "minecraft:milk", amount: 250}], ingredients: [{item: "spore:milky_sack"}]});
<recipetype:create:filling>.addJsonRecipe("create/filling/milk", {type: "create:filling", results: [{id: "spore:milky_sack"}], ingredients: [{item: "spore:alveolic_sack"}, {type: "neoforge:single", fluid: "minecraft:milk", amount: 250}]});

//Vial
craftingTable.addShapeless("bile_vial", <item:spore:bile_vial>*3, [<item:spore:crusted_bile>, <item:minecraft:glass_bottle>, <item:minecraft:glass_bottle>,<item:minecraft:glass_bottle>,]);

//Gas Mask
<tag:item:curios:head>.add(<item:spore:gas_mask>);
craftingTable.remove(<item:spore:gas_mask>);
craftingTable.addShaped("gas_mask", <item:spore:gas_mask>, [[<item:minecraft:iron_nugget>, <item:minecraft:iron_nugget>, <item:minecraft:iron_nugget>], [<item:minecraft:iron_nugget>, <item:minecraft:glass_pane>,<item:minecraft:iron_nugget>], [<tag:item:minecraft:wool>,<item:create:iron_sheet>,<tag:item:minecraft:wool>]]);

//Foods tag
<tag:item:c:foods>.add(<item:spore:biomass>);
<tag:item:c:foods>.add(<item:spore:tendon_gum>);
<tag:item:c:foods>.add(<item:spore:fried_wing_membrane>);
<tag:item:c:foods>.add(<item:spore:brain_noodles>);
<tag:item:c:foods>.add(<item:spore:vigil_eye_soup>);
<tag:item:c:foods>.add(<item:spore:roasted_tumor>);
<tag:item:c:foods>.add(<item:spore:roasted_heart_kebab>);
<tag:item:c:foods>.add(<item:spore:heart_kebab>);
<tag:item:c:foods>.add(<item:spore:fiber_stew>);
<tag:item:c:foods>.add(<item:spore:sausage>);
<tag:item:c:foods>.add(<item:spore:decayed_limbs>);
<tag:item:c:foods>.add(<item:spore:stuffed_abomination>);
<tag:item:c:foods>.add(<item:spore:amalgamated_roast>);
<tag:item:c:foods>.add(<item:spore:fleshy_ribs>);
<tag:item:c:foods>.add(<item:spore:fungal_burger>);
<tag:item:c:foods>.add(<item:spore:slice_of_heartpie>);
<tag:item:c:foods>.add(<item:spore:fungal_sauce>);
<tag:item:c:foods>.add(<item:spore:organoid_soup>);
<tag:item:c:foods>.add(<item:spore:milky_sack>);
<tag:item:c:foods>.add(<item:spore:eldritch_sushi>);

//Bile Bucket recipes replacements
<recipetype:create:filling>.addJsonRecipe("create/filling/gastric_reagent", {type: "create:filling", results: [{id: "spore:gastric_reagent"}], ingredients: [{item: "spore:symbiotic_reagent"}, {type: "neoforge:single", fluid: "spore:bile", amount: 3000}]});
<recipetype:create:filling>.addJsonRecipe("create/filling/bile_tumor", {type: "create:filling", results: [{id: "spore:bile_tumor"}], ingredients: [{item: "spore:tumor"}, {type: "neoforge:single", fluid: "spore:bile", amount: 125}]});

//Reagents
craftingTable.remove(<item:spore:symbiotic_reagent>);
craftingTable.remove(<item:spore:cryogenic_reagent>);
craftingTable.remove(<item:spore:corrosive_reagent>);
craftingTable.remove(<item:spore:serrated_reagent>);
craftingTable.remove(<item:spore:voracious_reagent>);