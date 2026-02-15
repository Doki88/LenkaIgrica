import { createImage } from "../../utils.js";
import spriteGoombaLeft from "../../../img/neutralci/kalinaLeft.png";
import spriteGoombaRight from "../../../img/neutralci/kalina.png";
import { c } from "../../canvas.js";
 
export class Kalina {
    constructor({
       position,
       velocity,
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
   
       this.width = 290;
       this.height = 290;
   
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
          2250,
          2250,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update() {
       
       
       this.draw();
       
       
       this.distance.traveled += Math.abs(this.velocity.x);
     }
}
