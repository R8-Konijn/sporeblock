ServerEvents.tick(event => {
    if (event.server.tickCount % 1200 !== 0) return
    
    const level =  event.server.overworld()
    for (const entity of level.getEntities()) {
        if (entity.type != "spore:mound") continue
        if (entity.nbt.getInt("age") <= 2) continue
        if (Math.random() <= 0.9) continue
        let searchMode = true
        let mPos = [Math.floor(entity.x), Math.floor(entity.y), Math.floor(entity.z)] //mound Position
        //Iteration of blocks
        for (let dx = -50; dx <= 50; dx++) {
          for (let dy = -50; dy <=50; dy++) {
            for (let dz = -50; dz <=50; dz++) {
              if (searchMode){ 
                let block = level.getBlock(mPos[0]+dx, mPos[1]+dy, mPos[2]+dz)
                if (block.getId() == "create:belt" && searchMode) {
                  let nbt = block.getEntityData()
                  let control = level.getBlock(nbt.Controller[0],nbt.Controller[1], nbt.Controller[2]) //Identifying the belt block that stores data
                  let controlNbt = control.getEntityData()
                  let k = 0
                  for (const iteritem of controlNbt.Inventory.Items) {
                    if (Item.of(iteritem.Item.id).hasTag("c:foods") && searchMode){
                      searchMode = false //The Mound found food!
                      let fp = parseFloat(String(iteritem.Pos)) //Pos measures the belt distance to the controller block
                      let facing = control.properties.facing
                      let slope = control.properties.slope
                      let s = 0.0
                      let dirx = 0.0
                      let dirz = 0.0
                      // Direction
                      if (slope == "upward") {
                        s = fp
                      }
                      if (slope == "downward") {
                        s = -1.0*fp
                      }
                      if (facing == "north") {
                        dirz = -1.0*fp
                      }
                      if (facing == "south") {
                        dirz = fp
                      }
                      if (facing == "east") {
                        dirx = fp
                      }
                      if (facing == "west") {
                        dirx = -1.0*fp
                      }
                      let finalpos = [Number(nbt.Controller[0]) + dirx + 0.25, Number(nbt.Controller[1]) + s + 1, Number(nbt.Controller[2]) + dirz + 0.25] //Spawn position for the mound.
                      let newMound = level.createEntity("spore:mound")
                      newMound.x = finalpos[0]
                      newMound.y = finalpos[1]
                      newMound.z = finalpos[2]
                      newMound.spawn()
                      controlNbt.Inventory.Items.remove(k)
                      control.setEntityData(controlNbt)
                    }
                    else {
                      k++
                    }
                }
                }
                }
              }
            }
          }
        }
        //For each belt, iterate items on it.
        //Each item: check if food and on if covered = 0b
        //If yes: destroy item, grow a mound on the position, then continue (to the next mound)
  })