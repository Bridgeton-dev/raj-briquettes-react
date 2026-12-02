// Tiny event bus for the quick-Enquire modal: any button calls openEnquiry(productName, triggerEl).
export const ENQUIRE_EVENT = 'hng:enquire';
export function openEnquiry(product = '', trigger = null) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: { product, trigger: trigger || document.activeElement } }));
}
