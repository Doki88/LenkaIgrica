import { createImage, createImageAsync, zvoneTouch } from "../../utils.js";
import spriteDarko from "../../../img/neutralci/darko.png";
import spriteMaja from "../../../img/neutralci/maja.png";
import spriteSandra from "../../../img/neutralci/fotelja.png";


import { c } from "../../canvas.js";
import { canvas } from "../../canvas.js";
import { gravity } from "../../canvas.js";

export class Darko {
    constructor({
       position,
       distance = {
         limit: 50,
         traveled: 0,
       },
     }) {
       this.position = {
         x: position.x,
         y: position.y,
       };
   
      //  this.velocity = {
      //    x: velocity.x,
      //    y: velocity.y,
      //  };
   
       this.width = 360;
       this.height = 420;
   
       this.sprites = {
         stand: {
           right: createImage(spriteDarko),
           left: createImage(spriteDarko),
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
          800,
          650,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {
      
       
       this.draw();
       
       //this.distance.traveled += Math.abs(this.velocity.x);
   
     }
}

export class Maja {
    constructor({
       position,
       distance = {
         limit: 50,
         traveled: 0,
       },
     }) {
       this.position = {
         x: position.x,
         y: position.y,
       };
   
      
   
       this.width = 330;
       this.height = 390;
   
       this.sprites = {
         stand: {
           right: createImage(spriteMaja),
           left: createImage(spriteMaja),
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
          900,
          700,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {

       this.draw();
   
     }
}

export class Sandra {
    constructor({
       position,
       distance = {
         limit: 50,
         traveled: 0,
       },
     }) {
       this.position = {
         x: position.x,
         y: position.y,
       };
   
      
   
       this.width = 370;
       this.height = 430;
   
       this.sprites = {
         stand: {
           right: createImage(spriteSandra),
           left: createImage(spriteSandra),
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
          1200,
          1000,
         this.position.x,
         this.position.y,
         this.width,
         this.height
       );
     }
   
     update(player) {

       this.draw();
   
     }
}
