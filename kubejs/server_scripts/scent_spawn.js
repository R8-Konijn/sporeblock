// s/o MDK discord people (DINO, deepacat, murphy slaw in particular) to help me figure out how this works
ServerEvents.tick(event => {
    if (event.server.tickCount % 1200 !== 0) return

    const level =  event.server.overworld()

    let moblist = ["spore:inf_human", "spore:inf_villager", "spore:inf_pillager", "spore:inf_husk"]
 
    for (const entity of level.getEntities()) {
        if (!entity.nbt?.contains("max_age")) continue
        if (entity.nbt.getInt("age") !== 4) continue

        let pos = entity.blockPosition()
        let block = level.getBlock(pos)

        let spawnedId
        if (block.getId() === "minecraft:water") {
            spawnedId = "spore:inf_drowned"
        } else {
            spawnedId = moblist[Math.floor(Math.random() * moblist.length)]
        }

        let newEntity = level.createEntity(spawnedId)
        newEntity.x = entity.x
        newEntity.y = entity.y
        newEntity.z = entity.z
        newEntity.spawn()
  }
})

ServerEvents.tick(event => {
    if (event.server.tickCount % 6000 !== 1500) return

    const level =  event.server.overworld()
 
    for (const entity of level.getEntities()) {
    
        if (!entity.nbt?.contains("age")) continue
        if (entity.nbt.getInt("age") !== 4) continue

        let newEntity = level.createEntity("spore:scamper")
        newEntity.x = entity.x
        newEntity.y = entity.y
        newEntity.z = entity.z
        let nbt = newEntity.nbt.merge({ "evo_points": -1 })
        newEntity.setNbt(nbt)
        newEntity.spawn()
  }
})