/** Clave de sessionStorage: la intro se ve una sola vez por sesión. */
export const INTRO_SESSION_KEY = "be-intro";

/**
 * Script inline (en <head>): decide ANTES de pintar si la intro se muestra.
 * Solo en la home, una vez por sesión y nunca con prefers-reduced-motion.
 */
export const introScript = `try{var p=location.pathname;if((p==="/"||p==="/en"||p==="/en/")&&!sessionStorage.getItem("${INTRO_SESSION_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="playing"}}catch(e){}`;
