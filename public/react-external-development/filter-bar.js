import { createReactWrapper, } from '@amzn/katal-wc-react-wrapper';
export var KatFilterBar = createReactWrapper('kat-filter-bar', 'KatFilterBar', {
    'katFilterBarAction': 'KatFilterBarAction',
    'showActionApply': 'show-action-apply',
    'showActionClear': 'show-action-clear',
    'showActionFilters': 'show-action-filters',
    'showActionSearch': 'show-action-search',
    'showActionSettings': 'show-action-settings',
    'showActionSort': 'show-action-sort',
}, {
    'onAction': 'action',
});
