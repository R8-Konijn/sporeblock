//let enchants = ["minecraft:sweeping_edge","minecraft:looting","minecraft:quick_charge","minecraft:silk_touch","minecraft:density","minecraft:flame","minecraft:aqua_affinity","spore:cryogenic_aspect","minecraft:loyalty","spore:symbiotic_reconstitution","minecraft:punch","minecraft:sharpness","minecraft:frost_walker","minecraft:impaling","minecraft:riptide","minecraft:mending","minecraft:protection","spore:gastric_spewage","minecraft:swift_sneak","minecraft:fire_aspect","minecraft:smite","minecraft:knockback","minecraft:depth_strider","minecraft:infinity","minecraft:vanishing_curse","minecraft:efficiency","minecraft:soul_speed","minecraft:breach","minecraft:fortune","spore:serrated_thorns","minecraft:multishot","minecraft:channeling","minecraft:binding_curse","create:potato_recovery","minecraft:power","minecraft:projectile_protection","spore:voracious_maw","minecraft:fire_protection","minecraft:luck_of_the_sea","spore:unwavering_nature","minecraft:respiration","minecraft:piercing","minecraft:feather_falling","minecraft:unbreaking","minecraft:lure","spore:mutagenic_reactant","minecraft:wind_burst","spore:corrosive_potency","minecraft:bane_of_arthropods","minecraft:blast_protection","create:capacity","minecraft:thorns"]

/*
//Run this code IN SERVER SCRIPTS to get a list of all enchants available
const $Registries = Java.loadClass('net.minecraft.core.registries.Registries')

ServerEvents.loaded(event => {
  const registry = event.server.registryAccess().registryOrThrow($Registries.ENCHANTMENT)
  let bonk = []

  registry.keySet().forEach(id => {
    bonk.push(id.toString())
  })
    bonk.sort()
    console.info(JSON.stringify(bonk))
})
*/