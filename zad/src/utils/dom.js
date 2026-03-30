/**
 * Safe DOM Query Utilities
 * Null-safe DOM element selection and manipulation
 */

/**
 * Get element by ID with null check
 * @param {string} id - Element ID
 * @returns {HTMLElement|null}
 */
export function $(id) {
  return document.getElementById(id);
}

/**
 * Query selector with null check
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element (default: document)
 * @returns {HTMLElement|null}
 */
export function $$(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * Query selector all with null check
 * @param {string} selector - CSS selector
 * @param {HTMLElement} parent - Parent element (default: document)
 * @returns {NodeList}
 */
export function $$$(selector, parent = document) {
  return parent.querySelectorAll(selector);
}

/**
 * Safe element text content setter
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} text - Text content
 */
export function setText(element, text) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.textContent = text;
}

/**
 * Safe element HTML setter
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} html - HTML content
 */
export function setHTML(element, html) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.innerHTML = html;
}

/**
 * Safe element class toggle
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} className - Class name
 * @param {boolean} force - Force state
 */
export function toggleClass(element, className, force) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.classList.toggle(className, force);
}

/**
 * Safe element style setter
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} property - CSS property
 * @param {string} value - CSS value
 */
export function setStyle(element, property, value) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.style[property] = value;
}

/**
 * Safe event listener
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} event - Event type
 * @param {Function} handler - Event handler
 * @param {object} options - Event options
 */
export function on(element, event, handler, options) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.addEventListener(event, handler, options);
}

/**
 * Safe event listener removal
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} event - Event type
 * @param {Function} handler - Event handler
 * @param {object} options - Event options
 */
export function off(element, event, handler, options) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.removeEventListener(event, handler, options);
}

/**
 * Safe attribute setter
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} attr - Attribute name
 * @param {string} value - Attribute value
 */
export function setAttr(element, attr, value) {
  const el = typeof element === "string" ? $(element) : element;
  if (el) el.setAttribute(attr, value);
}

/**
 * Safe attribute getter
 * @param {string|HTMLElement} element - Element or ID
 * @param {string} attr - Attribute name
 * @returns {string|null}
 */
export function getAttr(element, attr) {
  const el = typeof element === "string" ? $(element) : element;
  return el ? el.getAttribute(attr) : null;
}

export default {
  $,
  $$,
  $$$,
  setText,
  setHTML,
  toggleClass,
  setStyle,
  on,
  off,
  setAttr,
  getAttr,
};
