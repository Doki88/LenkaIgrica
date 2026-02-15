import { createImage, createImageAsync, zvoneTouch } from "../utils.js";
import spriteGoombaLeft from "../../img/neutralci/daca.png";
import spriteGoombaRight from "../../img/neutralci/daca.png";
import { c } from "../canvas.js";
import { canvas } from "../canvas.js";
import { gravity } from "../canvas.js";
import { state } from "../Podaci/State.js";

export class ZoranIBilja {
    constructor({
       position,
       velocity,
       dodirujuSe = false,
       distance = {
         limit: 11000,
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
   
       this.width = 500;
       this.height = 500;
   
       this.sprites = {
         stand: {
           right: createImage(spriteGoombaRight),
           left: createImage(spriteGoombaLeft),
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
          1670,
         1600,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {

       this.draw();
       if(!state.dosaoDoZokija){
         this.position.x += this.velocity.x;
          this.position.y += this.velocity.y;
       
       }
       
       this.distance.traveled += Math.abs(this.velocity.x);
      
       if (this.distance.traveled > this.distance.limit) {
         this.distance.traveled = 0;
         this.velocity.x = -this.velocity.x;
   
         if (this.currentSprite === this.sprites.stand.left) {
           this.currentSprite = this.sprites.stand.right;
         } else {
           this.currentSprite = this.sprites.stand.left;
         }
       }
     }
}
