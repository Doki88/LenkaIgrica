import { createImage, createImageAsync } from "../utils.js";
import mihajloStandLeft from "../../img/neutralci/spriteMarioStandLeft1.png";
import mihajloStandRight from "../../img/neutralci/mihajloStandRight.png";
import spriteMihajloRunRight from "../../img/neutralci/spriteMarioRunRight.png";
import spriteMihajloRunLeft from "../../img/neutralci/spriteMarioRunLeft.png";

import { c } from "../canvas.js";
import { canvas } from "../canvas.js";
import { gravity } from "../canvas.js";
import { state } from "../Podaci/State.js";

// export class Mihajlo {
//     constructor({
//        position,
//        velocity,
//        distance = {
//          limit: 50,
//          traveled: 0,
//        },
//      }) {
//        this.position = {
//          x: position.x,
//          y: position.y,
//        };
   
//        this.velocity = {
//          x: velocity.x,
//          y: velocity.y,
//        };
   
//        this.width = 155;
//        this.height = 144;
   
//        this.sprites = {
//          stand: {
//            right: createImage(spriteGoombaRight),
//            left: createImage(spriteGoombaLeft),
//          },
//          run: {
//             right: createImage(spriteRunRight),
//          }
//        };
   
//       this.currentSprite = this.sprites.stand.left;
//        //this.currentSprite = this.sprites.run.right;
   
//        this.frames = 0;
   
//        this.distance = distance;
//      }
   
//      draw() {
       
//        c.drawImage(
//          this.currentSprite,
//          0,
//          0,
//          555,
//          555,
//          this.position.x,
//          this.position.y,
//          this.width,
//          this.height
//        );
//      }
   
//      update() {
//        // this.frames++;
//        // if (this.frames >= 58) this.frames = 0;
//        this.draw();
//        this.position.x += this.velocity.x;
//        this.position.y += this.velocity.y;
   
//       //  if (this.position.y + this.height + this.velocity.y <= canvas.height)
//       //    this.velocity.y += gravity;
   
      
     
   
      
//      }
// }

export class Mihajlo {
  constructor( position = { x: 34700, y: 100 }) {
    this.energy = 100;
   
    this.speed = 11;

     this.position = {
        x: position.x,
        y: position.y
    };
    
    this.velocity = {
      x: 0,
      y: 0,
    };

    this.scale = 0.33;
    this.width = 398 * this.scale;
    this.height = 353 * this.scale;

    this.image = createImage(mihajloStandRight);
    this.frames = 0;
    this.sprites = {
      stand: {
        right: createImage(mihajloStandRight),
        left: createImage(mihajloStandLeft),
        fireFlower: {
            right: createImage(mihajloStandRight),
            left: createImage(mihajloStandRight),
        },
      },
      run: {
        right: createImage(spriteMihajloRunRight),
        left: createImage(spriteMihajloRunLeft),
         
      },
       
    };

    this.currentSprite = this.sprites.stand.left;
    this.currentCropWidth = 398;
    
    
    this.opacity = 1;
  }

  draw() {
    c.save();

   
   
    c.drawImage(
      this.currentSprite,
      this.currentCropWidth * this.frames,
      0,
      this.currentCropWidth,
      353,
      this.position.x,
      this.position.y,
      this.width,
      this.height
    );
    c.restore();
  }

  update() {
    this.frames++;
    const { currentSprite, sprites } = this;

     

    if (
      this.frames > 58 &&
      (currentSprite === sprites.stand.fireFlower.left ||
        currentSprite === sprites.stand.fireFlower.right)
    )
      this.frames = 0;
    else if (currentSprite === sprites.stand.right) {
      this.frames = 0;
    } else if (currentSprite === sprites.stand.left) {
      this.frames = 0;
    } else if (
      this.frames > 28 &&
      (currentSprite === sprites.run.right ||
        currentSprite === sprites.run.left)
    )
      this.frames = 0;
    // else if (
    //   currentSprite === sprites.jump.right ||
    //   currentSprite === sprites.jump.left ||
    //   currentSprite === sprites.jump.fireFlower.right ||
    //   currentSprite === sprites.jump.fireFlower.left ||
    //   currentSprite === sprites.shoot.fireFlower.left ||
    //   currentSprite === sprites.shoot.fireFlower.right
    // )
    //   this.frames = 0;

    this.draw();

   
    //  if(state.animating){

       this.position.x += this.velocity.x;
       this.position.y += this.velocity.y;

      //  if (this.position.y + this.height + this.velocity.y <= canvas.height){
      //   this.velocity.y += gravity;
      // }
    //  }

   

    
      
     
    // if (this.invincible) {
    //   if (this.opacity === 1) this.opacity = 0;
    //   else this.opacity = 1;
    // } else this.opacity = 1;
  }
}

