import settings from './_settings.js';
const defaultSpriteSize = 32;

/**
 * Retrieves the 2d context from the HTML Canvas.
 * @param {HTMLCanvasElement} canvas The canvas element to get / configure the context for.
 * @returns 
 */
export function get2dContext(canvas) {
  const context = canvas.getContext('2d');
  return Object.assign(context, {
    font : `${ settings?.sprite?.size || defaultSpriteSize}px serif`,
    textAlign : 'center',
    textBaseline : 'middle'
  });
}

const canvas = document.getElementById('game');
const context = Object.assign(get2dContext(canvas), {
  width: canvas.width,
  height: canvas.height,
}); 
export default context;
