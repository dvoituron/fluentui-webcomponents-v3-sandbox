import Sortable, { SortableOptions } from 'sortablejs';

/**
 * HTML attributes for configuring sortable containers:
 *
 * Container (div) attributes:
 * - data-sortable-group: Group name to allow moving items between lists (e.g., "shared")
 * - data-sortable-enabled: Enable/disable sortable (default: "true")
 * - data-sortable-animation: Animation duration in milliseconds (default: 150)
 * - data-sortable-handle: CSS selector for drag handle (optional)
 * - data-sortable-ghost-class: CSS class for ghost element (optional)
 * - data-sortable-chosen-class: CSS class for chosen element (optional)
 * - data-sortable-drag-class: CSS class for dragging element (optional)
 *
 * Item (fluent-option) attributes:
 * - data-sortable-disabled: Set to "true" to prevent this item from being dragged
 */

interface SortableConfig {
  group?: string | { name: string; pull?: boolean | string; put?: boolean | string };
  animation?: number;
  handle?: string;
  ghostClass?: string;
  chosenClass?: string;
  dragClass?: string;
  filter?: string;
}

/**
 * Reads configuration from HTML data attributes
 */
function getConfigFromElement(element: HTMLElement): SortableConfig {
  const config: SortableConfig = {};

  // Group configuration for moving items between lists
  const group = element.getAttribute('data-sortable-group');
  if (group) {
    config.group = group;
  }

  // Animation duration
  const animation = element.getAttribute('data-sortable-animation');
  if (animation) {
    config.animation = parseInt(animation, 10);
  }

  // Handle selector
  const handle = element.getAttribute('data-sortable-handle');
  if (handle) {
    config.handle = handle;
  }

  // CSS classes for styling
  const ghostClass = element.getAttribute('data-sortable-ghost-class');
  if (ghostClass) {
    config.ghostClass = ghostClass;
  }

  const chosenClass = element.getAttribute('data-sortable-chosen-class');
  if (chosenClass) {
    config.chosenClass = chosenClass;
  }

  const dragClass = element.getAttribute('data-sortable-drag-class');
  if (dragClass) {
    config.dragClass = dragClass;
  }

  // Filter for disabled items
  config.filter = '[data-sortable-disabled="true"]';

  return config;
}

/**
 * Initializes sortable on a single container element
 */
export function initializeSortable(element: HTMLElement): Sortable | null {
  const enabled = element.getAttribute('data-sortable-enabled');

  console.log('Initializing sortable for element:', element, 'with enabled:', enabled);

  if (enabled === 'false') {
    return null;
  }

  const config = getConfigFromElement(element);

  const options: SortableOptions = {
    animation: config.animation ?? 150,
    group: config.group,
    handle: config.handle,
    ghostClass: config.ghostClass ?? 'sortable-ghost',
    chosenClass: config.chosenClass ?? 'sortable-chosen',
    dragClass: config.dragClass ?? 'sortable-drag',
    filter: config.filter,

    // Callbacks for debugging and custom logic
    onStart: (evt: { item: any; }) => {
      console.log('Drag started:', evt.item);
    },
    onEnd: (evt: { from: { id: any; }; to: { id: any; }; oldIndex: any; newIndex: any; }) => {
      console.log('Drag ended:', {
        from: evt.from.id,
        to: evt.to.id,
        oldIndex: evt.oldIndex,
        newIndex: evt.newIndex,
      });
    },
    onAdd: (evt: { to: { id: any; }; }) => {
      console.log('Item added to list:', evt.to.id);
    },
    onRemove: (evt: { from: { id: any; }; }) => {
      console.log('Item removed from list:', evt.from.id);
    },
  };

  return new Sortable(element, options);
}

/**
 * Initializes sortable on all elements matching the selector
 */
export function initializeSortableAll(selector: string = '[data-sortable-group]'): Sortable[] {
  const elements = document.querySelectorAll<HTMLElement>(selector);
  const instances: Sortable[] = [];

  elements.forEach((element) => {
    const instance = initializeSortable(element);
    if (instance) {
      instances.push(instance);
    }
  });

  return instances;
}

/**
 * Destroys all sortable instances on the page
 */
export function destroyAllSortables(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-sortable-group]');
  elements.forEach((element) => {
    const sortable = (element as any).sortable;
    if (sortable) {
      sortable.destroy();
    }
  });
}

/**
 * Updates the configuration of an existing sortable instance
 */
export function updateSortableConfig(element: HTMLElement): void {
  const sortable = (element as any).sortable as Sortable;
  if (sortable) {
    const config = getConfigFromElement(element);
    sortable.option('group', config.group as any);
    sortable.option('animation', config.animation ?? 150);
    if (config.handle) sortable.option('handle', config.handle);
    if (config.ghostClass) sortable.option('ghostClass', config.ghostClass);
    if (config.chosenClass) sortable.option('chosenClass', config.chosenClass);
    if (config.dragClass) sortable.option('dragClass', config.dragClass);
  }
}

/**
 * Example: Initialize sortable when DOM is ready
 */
export function setupSortable(): void {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initializeSortableAll();
    });
  } else {
    initializeSortableAll();
  }
}
