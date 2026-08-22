import type { DOMAttributes } from 'react'

type CustomElement<T> = Partial<T & DOMAttributes<T> & { children?: any; class?: string; style?: any }>

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'md-filled-button': CustomElement<HTMLElement & { disabled?: boolean; type?: string; value?: string; href?: string }>
      'md-outlined-button': CustomElement<HTMLElement & { disabled?: boolean; type?: string; value?: string; href?: string }>
      'md-elevated-button': CustomElement<HTMLElement & { disabled?: boolean; type?: string; value?: string; href?: string }>
      'md-filled-tonal-button': CustomElement<HTMLElement & { disabled?: boolean; type?: string; value?: string; href?: string }>
      'md-text-button': CustomElement<HTMLElement & { disabled?: boolean; type?: string; value?: string; href?: string }>
      'md-icon-button': CustomElement<HTMLElement & { disabled?: boolean; href?: string; 'aria-label'?: string }>
      'md-chip-set': CustomElement<HTMLElement>
      'md-filter-chip': CustomElement<HTMLElement & { label?: string; selected?: boolean; disabled?: boolean; elevated?: boolean }>
      'md-assist-chip': CustomElement<HTMLElement & { label?: string; disabled?: boolean; href?: string; elevated?: boolean }>
      'md-input-chip': CustomElement<HTMLElement & { label?: string; disabled?: boolean; avatar?: boolean }>
      'md-suggestion-chip': CustomElement<HTMLElement & { label?: string; disabled?: boolean; href?: string }>
      'md-outlined-text-field': CustomElement<HTMLElement & { label?: string; value?: string; placeholder?: string; disabled?: boolean; required?: boolean; type?: string; error?: boolean; errorText?: string }>
      'md-filled-text-field': CustomElement<HTMLElement & { label?: string; value?: string; placeholder?: string; disabled?: boolean; required?: boolean; type?: string }>
      'md-dialog': CustomElement<HTMLElement & { open?: boolean; type?: string }>
      'md-tabs': CustomElement<HTMLElement & { activeTabIndex?: number }>
      'md-primary-tab': CustomElement<HTMLElement & { active?: boolean; 'aria-label'?: string }>
      'md-secondary-tab': CustomElement<HTMLElement & { active?: boolean; 'aria-label'?: string }>
      'md-circular-progress': CustomElement<HTMLElement & { value?: number; indeterminate?: boolean; fourColor?: boolean }>
      'md-linear-progress': CustomElement<HTMLElement & { value?: number; indeterminate?: boolean; fourColor?: boolean; buffer?: number }>
      'md-ripple': CustomElement<HTMLElement & { disabled?: boolean }>
      'md-elevation': CustomElement<HTMLElement>
      'md-switch': CustomElement<HTMLElement & { selected?: boolean; icons?: boolean; showOnlySelectedIcon?: boolean; disabled?: boolean }>
      'md-checkbox': CustomElement<HTMLElement & { checked?: boolean; indeterminate?: boolean; disabled?: boolean }>
      'md-menu': CustomElement<HTMLElement & { open?: boolean; anchor?: string }>
      'md-menu-item': CustomElement<HTMLElement & { headline?: string; disabled?: boolean }>
      'md-list': CustomElement<HTMLElement>
      'md-list-item': CustomElement<HTMLElement & { headline?: string; supportingText?: string; disabled?: boolean; href?: string }>
    }
  }
}
