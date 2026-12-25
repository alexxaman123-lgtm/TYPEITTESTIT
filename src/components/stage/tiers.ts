import type { Tier } from "../../engine/scoring";
import type { UiKey } from "../../i18n/ui";

export const TIER_NAME: Record<Tier["id"], UiKey> = { slow: "tierSlow", average: "tierAverage", talked: "tierTalked", ace: "tierAce", honorable: "tierHonorable", mythical: "tierMythical" };
