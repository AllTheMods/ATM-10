// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

    ServerEvents.recipes(allthemods => {
        // Rebalance of 'machine addon extender'
        allthemods.remove({id: 'oritech:crafting/core3alt'})
        allthemods.remove({id: 'oritech:crafting/core3'})
        allthemods.shaped(
            Item.of('oritech:machine_core_3', 1),
            [
                'AAA',
                'ABA',
                'AAA'
            ],
            {
                A: 'oritech:carbon_fibre_strands',
                B: 'oritech:fluxite_block'
            }
        )
        // allthemods.remove({output: 'oritech:machine_extender'})
        allthemods.shaped(
            Item.of('oritech:machine_extender', 1),
            [
                'AAA',
                'ABA',
                'AAA'
            ],
            {
                A: 'oritech:carbon_plating_block',
                B: 'oritech:machine_core_3'
            }
        )
        // Oil compatibility
        allthemods.remove({id: 'oritech:refinery/oilalt'})
        allthemods.remove({id: 'oritech:refinery/oilbase'})

        allthemods.custom({
  "type": "oritech:refinery",
  "fluidInput": {
    "amount": 1000,
    "fluid": "#c:crude_oil"
  },
  "fluidOutputs": [
    {
      "amount": 500,
      "fluid": "oritech:still_heavy_oil"
    },
    {
      "amount": 250,
      "fluid": "oritech:still_naphtha"
    },
    {
      "amount": 250,
      "fluid": "oritech:still_sulfuric_acid"
    }
  ],
  "ingredients": [],
  "results": [],
  "time": 120
})
    allthemods.custom({
  "type": "oritech:refinery",
  "fluidInput": {
    "amount": 1000,
    "fluid": "#c:crude_oil"
  },
  "fluidOutputs": [
    {
      "amount": 500,
      "fluid": "oritech:still_diesel"
    },
    {
      "amount": 500,
      "fluid": "oritech:still_naphtha"
    },
    {
      "amount": 500,
      "fluid": "oritech:still_sulfuric_acid"
    }
  ],
  "ingredients": [
    {
      "item": "oritech:clay_catalyst_beads"
    }
  ],
  "results": [],
  "time": 120
})
        // Refine raw ATM metals into dust using Sheol Fire.
        ;['allthemodium', 'vibranium', 'unobtainium'].forEach(material => {
            allthemods.custom({
                type: 'oritech:refinery',
                fluidInput: { amount: 250, fluid: 'oritech:still_sheol_fire' },
                fluidOutputs: [{ amount: 100, fluid: 'minecraft:lava' }],
                ingredients: [{ tag: 'c:raw_materials/' + material }],
                results: [{ count: 2, id: 'allthemodium:' + material + '_dust' }],
                time: 80
            }).id('allthemods:oritech/refinery/rawsheol/' + material)
        })

        // Rebalance enchanting stuff
        allthemods.replaceInput({id: 'oritech:crafting/catalyst_alt'}, 'minecraft:enchanting_table', 'apothic_enchanting:raven_enchanting_table')
        allthemods.replaceInput({id: 'oritech:crafting/catalyst'}, 'minecraft:enchanting_table', 'apothic_enchanting:raven_enchanting_table')

        // Cheaty alloys
        allthemods.remove({id: 'oritech:crafting/alloy/steel'})
        allthemods.remove({id: 'oritech:crafting/alloy/electrum'})
		
		// Resolve conflict between Infused Alloy and Redstone Alloy
		allthemods.custom({
		    "type": "oritech:foundry",
		    "ingredients": [
			  {
			    "tag": "c:storage_blocks/redstone"
			  },
			  {
			    "tag": "c:storage_blocks/copper"
			  }
		    ],
		    "results": [
			  {
			    "count": 1,
			    "id": "enderio:redstone_alloy_block"
			  }
		    ],
		    "time": 1080
		}).id("oritech:foundry/alloy/compat/enderio/redstonealloy")

		allthemods.remove({ id: 'oritech:silicon_blockblock' })

		allthemods.shaped('oritech:tech_door', ['PP', 'PR', 'PP'], { P: '#c:plates/steel', R: '#c:dusts/redstone' }).id('oritech:crafting/techdoor')

		allthemods.replaceInput({ id: 'oritech:biomass_blockblockinv' }, '#c:storage_blocks/biomass', 'oritech:biomass_block')
		allthemods.replaceInput({ id: 'oritech:silicon_blockblockinv' }, '#c:storage_blocks/silicon', 'oritech:silicon_block')
		allthemods.replaceInput({ id: 'oritech:plutonium_dustblockinv' }, '#c:dusts/plutonium', 'oritech:plutonium_dust')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
