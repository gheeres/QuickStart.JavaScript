import settings from './_settings.js';

/**
 * Retrieves the bounding rectange for the sprite.
 * @param {Object} sprite The sprite
 * @param {number} size The optional size of the sprite
 * @returns {Object} The bounding x1,y1;x2,y2 rectangle.
 */
export function getBoundingRectangle(sprite, size) {
  if (! size) {
    size = settings.sprite.size;
  }
  return {
    x1: sprite.x - (size / 2),
    y1: sprite.y - (size / 2),
    x2: sprite.x + (size / 2),
    y2: sprite.y + (size / 2),
  };
}

/**
 * Checks to see if the currect sprite collides or interects the bounding rectangle.
 * @param {Object} sprite1 The first sprite to check.
 * @param {Object} sprite2 The second sprite to check.
 * @returns {Boolean} True if the sprite intersects, false if othewise.
 */
export function collidesWith(sprite1, sprite2) {
  let sprite2BoundingRectangle = getBoundingRectangle(sprite2);
  return intersectsWith(sprite1, sprite2BoundingRectangle.x1, sprite2BoundingRectangle.y1,
                                 sprite2BoundingRectangle.x2, sprite2BoundingRectangle.y2);
}

/**
 * Checks to see if the currect sprite collides or interects the bounding rectangle.
 * @param {Object} sprite The sprite.
 * @param {Integer} x1 The upper left bounding x coordinate.
 * @param {Integer} y1 The upper left bounding u coordinate.
 * @param {Integer} x2 The lower right bounding x coordinate.
 * @param {Integer} y2 The lower right bounding y coordinate.
 * @returns {Boolean} True if the sprite intersects, false if othewise.
 */
export function intersectsWith(sprite, x1, y1, x2, y2) {
  let self = getBoundingRectangle(sprite);
  return ((self.x1 < x2) && (self.x2 > x1) &&
          (self.y1 < y2) && (self.y2 > y1));
}

/**
 * Calculates the position of the element based on the specified speed and velocity.
 * @param {Object} sprite The sprite
 * @returns {Object} The calculated x,y coordinate.
 */
export function calculatePosition(sprite) {
  let angle = sprite.direction * (Math.PI / 180);
  return {
    x: (sprite.speed * (sprite.modifier?.x || 1)) * Math.cos(angle) + sprite.x,
    y: (sprite.speed * (sprite.modifier?.y || 1)) * Math.sin(angle) + sprite.y
  }
}

/**
 * Moves the specified sprite to the specified x,y coordinates.
 * @param {Object} sprite The sprite
 * @param {number} x The new coordinate in the horizontal space or x-axis
 * @param {number} y The new coordinate in the veritcal space or y-axis
 * @returns {Object} The instance of the sprite.
 */
export function move(sprite, x, y) {
  if ((! x) && (! y)) {
    let location = calculatePosition(sprite);
    x = location.x;
    y = location.y;
  }

  sprite.x = x || sprite.x;
  sprite.y = y || sprite.y;
  return sprite;
}

