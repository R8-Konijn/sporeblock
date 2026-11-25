// Credits to FryoKnight for this script!
(function () {

    // Only load rendering code on the physical client.
    if (!Platform.isClientEnvironment()) {
        return;
    }

    // ============================================================
    // CURIOS CLASSES
    // ============================================================

    var ICurioRenderer = Java.loadClass(
        "top.theillusivec4.curios.api.client.ICurioRenderer"
    );

    var CuriosRendererRegistry = Java.loadClass(
        "top.theillusivec4.curios.api.client.CuriosRendererRegistry"
    );

    var TypeInfo = Java.loadClass(
        "dev.latvian.mods.rhino.type.TypeInfo"
    );

    // ============================================================
    // MINECRAFT CLASSES
    // ============================================================

    var BuiltInRegistries = Java.loadClass(
        "net.minecraft.core.registries.BuiltInRegistries"
    );

    var ResourceLocation = Java.loadClass(
        "net.minecraft.resources.ResourceLocation"
    );

    var HumanoidModel = Java.loadClass(
        "net.minecraft.client.model.HumanoidModel"
    );

    var ItemRenderer = Java.loadClass(
        "net.minecraft.client.renderer.entity.ItemRenderer"
    );

    var OverlayTexture = Java.loadClass(
        "net.minecraft.client.renderer.texture.OverlayTexture"
    );

    // ============================================================
    // SPORE CLASSES
    // ============================================================

    var GasMaskModel = Java.loadClass(
        "com.Harbinger.Spore.Client.Models.GasMaskModel"
    );

    var CustomModelArmorData = Java.loadClass(
        "com.Harbinger.Spore.Sitems.CustomModelArmorData"
    );

    var SporeArmorData = Java.loadClass(
        "com.Harbinger.Spore.Sitems.BaseWeapons.SporeArmorData"
    );

    var SporeWeaponData = Java.loadClass(
        "com.Harbinger.Spore.Sitems.BaseWeapons.SporeWeaponData"
    );

    // Create Spore's original Gas Mask model.
    var gasMaskModel = new GasMaskModel();

    var gasMaskTexture = null;


    // ============================================================
    // CURIOS RENDERER
    // ============================================================

    var gasMaskRenderer = Java.makeFunctionProxy(
        TypeInfo.of(ICurioRenderer),

        function (
            stack,
            slotContext,
            poseStack,
            renderLayerParent,
            renderTypeBuffer,
            light,
            limbSwing,
            limbSwingAmount,
            partialTicks,
            ageInTicks,
            netHeadYaw,
            headPitch
        ) {

            // ----------------------------------------------------
            // Check the entity's model.
            // ----------------------------------------------------

            var humanoidModel;

            try {

                // Attempt to cast the entity's model into a
                // HumanoidModel.

                // This avoids the problematic .class.isInstance()
                // calls from the previous version.
                humanoidModel = Java.cast(
                    HumanoidModel,
                    renderLayerParent.getModel()
                );

            } catch (err) {

                // If the entity doesn't have a humanoid model,
                // skip rendering instead of crashing.
                return;
            }

            // ----------------------------------------------------
            // Determine the Gas Mask variant color.
            // ----------------------------------------------------

            var color = -1;
            var heldItem = stack.getItem();

            try {

                var armorData = Java.cast(
                    SporeArmorData,
                    heldItem
                );

                color = armorData.getVariant(stack).getColor();

            } catch (armorError) {

                // The item may use SporeWeaponData instead.
                try {

                    var weaponData = Java.cast(
                        SporeWeaponData,
                        heldItem
                    );

                    color = weaponData.getVariant(stack).getColor();

                } catch (weaponError) {

                    // Retain the default white color.
                    color = -1;
                }
            }

            // ----------------------------------------------------
            // Render the Gas Mask.
            // ----------------------------------------------------

            poseStack.pushPose();

            try {

                // Match Spore's original helmet positioning.
                humanoidModel.head.translateAndRotate(poseStack);

                // Use Spore's original texture.
                var renderType = humanoidModel.renderType(
                    gasMaskTexture
                );

                // Preserve enchantment glint.
                var consumer = ItemRenderer.getFoilBufferDirect(
                    renderTypeBuffer,
                    renderType,
                    false,
                    stack.hasFoil()
                );

                // Render the original Gas Mask model part.
                gasMaskModel.GasMask.render(
                    poseStack,
                    consumer,
                    light,
                    OverlayTexture.NO_OVERLAY,
                    color
                );

            } finally {

                poseStack.popPose();

            }
        }
    );


    // ============================================================
    // REGISTER THE GAS MASK RENDERER
    // ============================================================

    ClientEvents.entityRendererRegistry(function (event) {

        // Retrieve Spore's Gas Mask item.
        var gasMaskItem = BuiltInRegistries.ITEM.get(
            ResourceLocation.parse("spore:gas_mask")
        );

        // Retrieve the original texture from Spore's armor data.
        var armorData = Java.cast(
            CustomModelArmorData,
            gasMaskItem
        );

        gasMaskTexture = armorData.getTextureLocation();

        // Register the Curios renderer.
        CuriosRendererRegistry.register(
            gasMaskItem,

            function () {
                return gasMaskRenderer;
            }
        );

        console.info(
            "[Spore Curios] Gas Mask renderer registered!"
        );

    });

})();
