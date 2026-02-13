import canvas from './_canvas.js';
import { calculatePosition, getBoundingRectangle, intersectsWith, collidesWith, move } from './_sprite.js';
import { getRandomInt } from './_utils.js';

/**
 * Creates a random sprite based on the parent.
 * @param {Object} parent 
 */
function spawnChild(parent) {
  return {
    text: '💘',
    x: parent.x,
    y: parent.y
  }
}

let frames = 0;
function render(sprites) {
  // console.log(`Rendering frame ${ frames + 1 }...`);
  canvas.clearRect(0, 0, canvas.width, canvas.height);
  for (let sprite of sprites) {
    canvas.fillText(sprite.text, sprite.x, sprite.y);
  }
  frames++;
}

function update(sprites) {
  let created = [];
  for(let sprite of sprites) {
    // let { x, y } = calculatePosition(sprite);
    // move(sprite, x, y);
    move(sprite);
    
    // At edge of screen? Bounce back...
    if ((sprite.x <= 0) || (sprite.x >= canvas.width)) {
      sprite.modifier.x *= -1;
    }
    if ((sprite.y <= 0) || (sprite.y >= canvas.height)) {
      sprite.modifier.y *= -1;
    }

    let collided = sprites.filter((other) => (other != sprite) && collidesWith(sprite, other));
    if (collided.length) {
      // Create new sprites
      let childSprite = spawnChild(sprite);
      created.push(childSprite);
    }
  }
  return created;
}

let sprite = {
  text: '🏹',
  x: 100,  y: 250,
  speed: 10, direction: 35,
  // Old school hack for reversing direction
  modifier: {
    x: 1,
    y: 1
  }
};
let sprite2 = {
  text: '💓',
  x: 400, y: 100,
  speed: 15, direction: 120,
  // Old school hack for reversing direction
  modifier: {
    x: 1,
    y: 1
  }
};

let collisions = [];
let sprites = [ sprite, sprite2 ];

setInterval(() => {
  let created = update(sprites);
  collisions = [ ...collisions, ...created ];
  // render(sprites);
  // render(created);
  render([ ...sprites, ...collisions ]);
}, 100);