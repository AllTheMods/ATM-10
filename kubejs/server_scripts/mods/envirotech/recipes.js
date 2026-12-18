ServerEvents.recipes((allthemods) => {
  const ccuTiers = [
    { tier: "litherite", metal: "allthemodium:allthemodium_block" },
    { tier: "erodium", metal: "allthemodium:allthemodium_block" },
    { tier: "kyronite", metal: "allthemodium:vibranium_block" },
    { tier: "pladium", metal: "allthemodium:vibranium_block" },
    { tier: "ionite", metal: "allthemodium:unobtainium_block" },
    { tier: "aethium", metal: "allthemodium:unobtainium_block" },
    {
      tier: "nanorite",
      metal: "allthemodium:vibranium_allthemodium_alloy_block",
    },
    {
      tier: "xerothium",
      metal: "allthemodium:unobtainium_vibranium_alloy_block",
    },
  ];

  // Resolve conflicts with EnviroCore Crystal Block Uncrafting
  ccuTiers.forEach((entry) => {
    allthemods.replaceInput(
      {
        id: `envirocore:blocks/crystals/${entry.tier}/ct_uncraft_${entry.tier}_blocks`,
      },
      `#envirocore:${entry.tier}_blocks`,
      Ingredient.of(`#envirocore:${entry.tier}_blocks`).except(
        `envirocore:${entry.tier}`,
      ),
    );
  });

  ccuTiers.forEach((entry, index) => {
    if (index == 0) {
      allthemods
        .shaped(
          `envirotech:${entry.tier}_void_miner_ccu`,
          ["CDC", "CMC", "ILI"],
          {
            C: `envirocore:${entry.tier}_crystal`,
            D: entry.metal,
            M: "envirocore:laser_diode",
            I: "#envirocore:structure/panels",
            L: "envirocore:laser_core",
          },
        )
        .id(`envirotech:block/void_miner/ct_${entry.tier}`);
    } else {
      allthemods
        .shaped(
          `envirotech:${entry.tier}_void_miner_ccu`,
          ["CDC", "CMC", "CLC"],
          {
            C: `envirocore:${entry.tier}_crystal`,
            D: entry.metal,
            M: `envirotech:${ccuTiers[index - 1].tier}_void_miner_ccu`,
            L: "envirocore:laser_core",
          },
        )
        .id(`envirotech:block/void_miner/ct_${entry.tier}`);
    }
  });

  allthemods
    .shaped("envirocore:assembler", ["VCF", "PIP", "OOO"], {
      V: "envirocore:volatile_memory",
      C: "envirocore:cpu",
      F: "envirocore:flash_memory",
      P: "allthemodium:allthemodium_plate",
      I: "#envirocore:structure/panels",
      O: "envirocore:obsidian_plate",
    })
    .id("envirocore:blocks/machines/assembler");
  [
    "envirocore:blocks/components/clear_structure_panel",
    "envirocore:blocks/components/laser_core",
    "envirocore:blocks/components/structure_panel",
    "envirocore:blocks/machines/memory_programmer",
    "envirocore:items/ct_rgb_controller",
  ].forEach((id) => {
    allthemods.replaceInput(
      id,
      Ingredient.of("#c:plates/obsidian"),
      Item.of("envirocore:obsidian_plate"),
    );
  });
  allthemods.replaceInput("envirocore:items/obsidian_plate", Ingredient.of("#c:obsidians"), Ingredient.of("#c:obsidians").except("minecraft:obsidian"));
});
