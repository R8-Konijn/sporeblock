// kubejsstudio block tags; re-apply merges by tag id
ServerEvents.tags('block', event => {
    event.remove('cucumber:mineable/paxel', 'spore:poisoning_lump')
    event.add('minecraft:mineable/axe', 'spore:poisoning_lump', 'spore:drowned_lump')
})
