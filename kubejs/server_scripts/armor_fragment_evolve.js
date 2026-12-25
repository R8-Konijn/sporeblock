ItemEvents.entityInteracted('spore:armor_fragment', event => {

  if (!event.target.nbt.contains("evolution")) return

  const new_evo_timer = event.target.nbt.getInt("evolution") + 1000

  let nbt = event.target.nbt.merge({ "evolution": new_evo_timer })

  event.target.setNbt(nbt)

  event.item.count--
  event.target.level.spawnParticles('minecraft:heart',
    true,
    event.target.x,
    event.target.y + event.target.bbHeight + 0.2,
    event.target.z,
    0.5, 0.5, 0.5,
    8,
    0.02
  )
})