// s/o MDK discord people (DINO, deepacat, murphy slaw in particular) to help me figure out how this works
const Pausing = Java.loadClass('me.ichun.mods.serverpause.common.ServerPause')

ServerEvents.tick(event => {
    if (Pausing.eventHandlerServer.serverPaused) return
    if (event.server.tickCount % 1200 !== 400) return

    const level =  event.server.overworld()

    let moblist = ["spore:inf_human", "spore:inf_villager", "spore:inf_pillager", "spore:inf_husk"]
    let aquaevolvedlist = ["spore:bloater", "spore:naiad"]
    let groundevo = ["spore:howler", "spore:stalker", "spore:brute", "spore:leaper", "spore:slasher", "spore:spitter", "spore:thorn", "spore:jagd", "spore:scavenger", "spore:knight", "spore:griefer", "spore:braiomil", "spore:busser"]
 
    for (const entity of level.getEntities()) {
        if (entity.type != 'spore:mound') continue
        if (entity.nbt.getInt("age") < 4) continue

        //If the mound is in contact with water, it will be able to evolve until age 7
        if (entity.isInWater()){
            let nbt = entity.nbt.merge({ "max_age": 7 })
            entity.setNbt(nbt)
        }
        if (!entity.isInWater()) {
            let nbt = entity.nbt.merge({ "max_age": 4 })
            entity.setNbt(nbt)
        }

        //The mound will summon different creatures depending on the situation
        let spawnedId = "spore:inf_drowned"
        if (!entity.isUnderWater() && entity.nbt.getInt("age") < 5) {
            spawnedId = moblist[Math.floor(Math.random() * moblist.length)]
        }
        if (entity.isUnderWater() && entity.nbt.getInt("age") >= 5) {
            spawnedId = aquaevolvedlist[Math.floor(Math.random() * aquaevolvedlist.length)]
        }
        if (!entity.isUnderWater() && entity.nbt.getInt("age") >= 5) {
            spawnedId = groundevo[Math.floor(Math.random() * groundevo.length)]
        }

        let newEntity = level.createEntity(spawnedId)
        if (entity.nbt.getInt("age") >= 6){
            let breaknbt = newEntity.nbt.merge({"breakingStrengthOverride": 6, "active_effects": [{"id": "minecraft:strength", "neoforge:cures": ["protected_by_totem", "milk"], "duration": 999999}]})
            newEntity.setNbt(breaknbt)
        }
        newEntity.x = entity.x
        newEntity.y = entity.y
        newEntity.z = entity.z
        newEntity.spawn()
        
        if (entity.nbt.getInt("age") >= 7) {
          let newEntity = level.createEntity("spore:kraken")
          newEntity.x = entity.x
          newEntity.y = entity.y
          newEntity.z = entity.z
          newEntity.spawn()
          entity.discard()
          event.server.tell(`Emerging...`)
          event.server.runCommandSilent('execute as @a at @s run playsound spore:calamity_spawn master @s ~ ~ ~ 1 1')
        }
  }
})

ServerEvents.tick(event => {
    if (Pausing.eventHandlerServer.serverPaused) return
    if (event.server.tickCount % 6000 !== 1500) return

    const level =  event.server.overworld()
 
    for (const entity of level.getEntities()) {
    
        if (entity.type != 'spore:mound') continue
        if (entity.nbt.getInt("age") < 4) continue

        let newEntity = level.createEntity("spore:scamper")
        newEntity.x = entity.x
        newEntity.y = entity.y
        newEntity.z = entity.z
        let nbt = newEntity.nbt.merge({ "evo_points": -1 })
        newEntity.setNbt(nbt)
        newEntity.spawn()
  }
})