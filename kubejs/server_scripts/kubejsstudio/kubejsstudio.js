// kubejsstudio custom: create_enchantment_industry:grinding/super_experience_block
ServerEvents.generateData('after_mods', event => {
    event.json(
      'create_enchantment_industry:recipe/grinding/super_experience_block',
      {
        "type": "create_enchantment_industry:grinding",
        "ingredients": [
          {
            "item": "create_enchantment_industry:super_experience_block"
          }
        ],
        "results": [
          {"amount":270,"id":"create_enchantment_industry:experience"}
        ]
      }
    )
})
// kubejsstudio custom: create_enchantment_industry:grinding/super_experience_nugget
ServerEvents.generateData('after_mods', event => {
    event.json(
      'create_enchantment_industry:recipe/grinding/super_experience_nugget',
      {
        "type": "create_enchantment_industry:grinding",
        "ingredients": [
          {
            "item": "create_enchantment_industry:super_experience_nugget"
          }
        ],
        "results": [{"amount":30,"id":"create_enchantment_industry:experience"}]
      }
    )
})
