/**
 * Shared look & feel for every Staff tab.
 * Implementation lives in ./staffUiKit — this file only re-exports it so
 * existing `import { … } from "./staffUi"` statements keep working.
 */
export { tones, roleTone, statusTone } from "./staffUiKit/staffTones";
export { panelCls, Panel, PanelHeader } from "./staffUiKit/StaffPanel";
export { IconTile, Pill, UserAvatar } from "./staffUiKit/StaffBadges";
export {
  SearchInput,
  primaryStyle,
  PrimaryButton,
  GhostButton,
  selectTriggerCls,
  inputCls,
} from "./staffUiKit/StaffInputs";
export { stagger, rise, Stagger, Rise, CountUp } from "./staffUiKit/StaffMotion";
