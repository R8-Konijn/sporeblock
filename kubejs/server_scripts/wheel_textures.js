BlockEvents.placed(["create:large_water_wheel", "create:water_wheel"], event => {
    const block = event.block
    let nbt = block.mergeEntityData({Material: {Name: "spore:rotten_planks"}})
    block.setEntityData(nbt)
})