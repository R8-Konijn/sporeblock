// Credits to FryoKnight for this script!
const CuriosApi = Java.loadClass(
    "top.theillusivec4.curios.api.CuriosApi"
);

const BuiltInRegistries = Java.loadClass(
    "net.minecraft.core.registries.BuiltInRegistries"
);

const ApplicableResult = Java.loadClass(
    "net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable$Result"
);

// Check whether an entity has the Gas Mask equipped in its Curios head slot.
function hasCuriosGasMask(entity) {
    let inventory = CuriosApi.getCuriosInventory(entity).orElse(null);

    if (inventory == null) {
        return false;
    }

    let headSlot = inventory.getCurios().get("head");

    if (headSlot == null) {
        return false;
    }

    let stacks = headSlot.getStacks();

    for (let i = 0; i < stacks.getSlots(); i++) {
        let stack = stacks.getStackInSlot(i);

        if (stack.isEmpty()) {
            continue;
        }

        let itemId = BuiltInRegistries.ITEM
            .getKey(stack.getItem())
            .toString();

        if (itemId == "spore:gas_mask") {
            return true;
        }
    }

    return false;
}

// Intercept Spore's mob effect application event.
NativeEvents.onEvent(
    "net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable",
    event => {

        let entity = event.getEntity();
        let instance = event.getEffectInstance();

        if (instance == null) {
            return;
        }

        let effectId = BuiltInRegistries.MOB_EFFECT
            .getKey(instance.getEffect().value())
            .toString();

        // Gas Mask protection against Mycelium.
        if (
            effectId == "spore:mycelium_ef" &&
            hasCuriosGasMask(entity)
        ) {
            event.setResult(ApplicableResult.DO_NOT_APPLY);
        }
    }
);

