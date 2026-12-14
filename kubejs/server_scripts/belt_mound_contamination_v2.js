const $ItemHandler = Java.loadClass('net.neoforged.neoforge.capabilities.Capabilities$ItemHandler');

//Blocks that cover and protect belts when placed above them
const coverBlocks = ["create:andesite_tunnel", "create:brass_tunnel", "create:andesite_table_cloth", "create:brass_table_cloth", "create:copper_table_cloth"]

let chunkMap = (n) => { return Array.from({ length: 2 * n + 1 }, (_, i) => i - n) }

ServerEvents.tick(event => {
    if (event.server.tickCount % 1200 !== 0) return
    
    const level =  event.server.overworld()
    for (const entity of level.getEntities()) {
        if (entity.type != "minecraft:creeper") continue
        //if (entity.nbt.getInt("age") <= 2) continue
        //if (Math.random() <= 0.9) continue
        let targetBlock = Block.getBlock("create:belt")
        let pos = BlockPos(entity.x, entity.y, entity.z) //mound Position
        let belts = []
        let searchMode = true
        //Iteration of blocks
        for (let dx of chunkMap(1)) {
          for (let dz of chunkMap(1)) {
                let chunk = level.getChunkAt(pos.offset(dx * 16, 0, dz * 16))
                chunk["findBlocks(java.util.function.BiPredicate,java.util.function.BiConsumer)"](
                // Predicate, if returned true then code below executes (This will only run in chunks the block is actually found in)
                (blockState, blockPos) => {
                    // Check if blockstate matches desired search block
                    return blockState.getBlock() == targetBlock
                },
                // Consumer, executes code if the predicate is true
                (blockPos, blockState) => {
                    const { x, y, z } = blockPos
                    //chunk radius x block range here
                    if (BlockPos(pos.x, pos.y, pos.z).distManhattan(BlockPos(x, y, z)) > 1 * 50) return
                    belts.push(BlockPos(x,y,z))
                }
            )
                for (let target_belt of belts){
                  if (searchMode) {
                    let block = level.getBlock(target_belt.x, target_belt.y, target_belt.z)
                    let supblock = level.getBlock(target_belt.x, target_belt.y + 1, target_belt.z)
                    let itemHandler = level.getCapability($ItemHandler.BLOCK, block.getPos());
                    let slotNumber = itemHandler.find("#c:foods");
                    if (slotNumber != -1 && !coverBlocks.includes(supblock.getId())) {
                      searchMode = false
                      itemHandler.extractItem(slotNumber, 1, false);
                      let newMound = level.createEntity("spore:mound")
                      newMound.x = target_belt.x+0.5
                      newMound.y = target_belt.y+1
                      newMound.z = target_belt.z+0.5
                      newMound.spawn()
                  }
                }}
              }
            }
          }
        }
  )