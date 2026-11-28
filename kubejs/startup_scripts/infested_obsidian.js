StartupEvents.registry('block', event => {
  event.create('infested_obsidian') // Create a new block
    .displayName('Infested Obsidian') // Set a custom name
    .soundType('stone') // Set a material (affects the sounds and some properties)
    .hardness(3) // Set hardness (affects mining time)
    .resistance(3) // Set resistance (to explosions, etc)
    .requiresTool(true) // Requires a tool or it won't drop (see tags below)
    .tagBlock('minecraft:mineable/pickaxe')
    .tagBlock('minecraft:needs_diamond_tool')
})