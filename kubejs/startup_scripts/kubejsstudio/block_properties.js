// kubejsstudio item/block properties; re-apply merges by id
BlockEvents.modification(event => {
    event.modify('spore:poisoning_lump', m => { m.destroySpeed = 1 })
    event.modify('spore:drowned_lump', m => { m.destroySpeed = 1 })
    event.modify('spore:hive_spawn', m => { m.hasCollision = true })
})
