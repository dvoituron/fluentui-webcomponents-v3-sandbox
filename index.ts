/*
    Go to `index.html` to upate the page
*/

import * as FluentUIComponents from '@fluentui/web-components';
import {
  webLightTheme,
  webDarkTheme,
  BrandVariants,
  Theme,
  createDarkTheme,
  createLightTheme,
} from '@fluentui/tokens';
import { setTheme } from '@fluentui/web-components';

setTheme(webLightTheme);

const registry = FluentUIComponents.FluentDesignSystem.registry;
FluentUIComponents.accordionDefinition.define(registry);
FluentUIComponents.accordionItemDefinition.define(registry);
FluentUIComponents.AnchorButtonDefinition.define(registry);
FluentUIComponents.AvatarDefinition.define(registry);
FluentUIComponents.BadgeDefinition.define(registry);
FluentUIComponents.ButtonDefinition.define(registry);
FluentUIComponents.CheckboxDefinition.define(registry);
FluentUIComponents.CompoundButtonDefinition.define(registry);
FluentUIComponents.CounterBadgeDefinition.define(registry);
FluentUIComponents.DialogBodyDefinition.define(registry);
FluentUIComponents.DialogDefinition.define(registry);
FluentUIComponents.DividerDefinition.define(registry);
FluentUIComponents.DrawerBodyDefinition.define(registry);
FluentUIComponents.DrawerDefinition.define(registry);
FluentUIComponents.DropdownDefinition.define(registry);
FluentUIComponents.DropdownOptionDefinition.define(registry);
FluentUIComponents.FieldDefinition.define(registry);
FluentUIComponents.ImageDefinition.define(registry);
FluentUIComponents.LabelDefinition.define(registry);
FluentUIComponents.LinkDefinition.define(registry);
FluentUIComponents.ListboxDefinition.define(registry);
FluentUIComponents.MenuButtonDefinition.define(registry);
FluentUIComponents.MenuDefinition.define(registry);
FluentUIComponents.MenuItemDefinition.define(registry);
FluentUIComponents.MenuListDefinition.define(registry);
FluentUIComponents.MessageBarDefinition.define(registry);
FluentUIComponents.ProgressBarDefinition.define(registry);
FluentUIComponents.RadioDefinition.define(registry);
FluentUIComponents.RadioGroupDefinition.define(registry);
FluentUIComponents.RatingDisplayDefinition.define(registry);
FluentUIComponents.SliderDefinition.define(registry);
FluentUIComponents.SpinnerDefinition.define(registry);
FluentUIComponents.SwitchDefinition.define(registry);
FluentUIComponents.TabDefinition.define(registry);
FluentUIComponents.TablistDefinition.define(registry);
FluentUIComponents.TabPanelDefinition.define(registry);
FluentUIComponents.TabsDefinition.define(registry);
FluentUIComponents.TextAreaDefinition.define(registry);
FluentUIComponents.TextDefinition.define(registry);
FluentUIComponents.TextInputDefinition.define(registry);
FluentUIComponents.ToggleButtonDefinition.define(registry);
FluentUIComponents.TooltipDefinition.define(registry);
FluentUIComponents.TreeItemDefinition.define(registry);
FluentUIComponents.TreeDefinition.define(registry);
