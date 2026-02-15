import { createImage, createImageAsync, zvoneTouch } from "../utils.js";

import spriteGoombaRight from "../../img/neutralci/babaJasa.png";
import { c } from "../canvas.js";
import { canvas } from "../canvas.js";
import { gravity } from "../canvas.js";

export class BabaJasa {
    constructor({
       position,
       velocity,
       dodirujuSe = false,
       distance = {
         limit: 50,
         traveled: 0,
       },
     }) {
       this.position = {
         x: position.x,
         y: position.y,
       };
   
       this.velocity = {
         x: velocity.x,
         y: velocity.y,
       };
   
       this.width = 450;
       this.height = 450;
   
       this.sprites = {
         stand: {
           right: createImage(spriteGoombaRight),
           left: createImage(spriteGoombaRight),
         },
       };
   
       this.currentSprite = this.sprites.stand.left;
   
       this.frames = 0;
   
       this.distance = distance;
     }
   
     draw() {
       
       c.drawImage(
         this.currentSprite,
         0,
         0,
         550,
         450,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {
      
       
       this.draw();
       
       
       this.distance.traveled += Math.abs(this.velocity.x);
   
     }
}
