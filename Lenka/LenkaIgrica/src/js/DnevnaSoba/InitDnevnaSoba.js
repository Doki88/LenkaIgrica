 
import { images } from ".././images";
 
import { state, stateDnevnaSoba, stateFinalBoss, statePodrum } from ".././Podaci/State";
 
// import background from "../../img/pozadine/podrum.png";
import background from "../../img/pozadine/dnevnaSoba1.png";
import { Platform } from "../Platform";

import block from "../../img/block.png";
import blockTri from "../../img/blockTri.png";
import lgPlatform from "../../img/lgPlatform.png";
import lgPlatformPodrumNovo from "../../img/pozadine/lgPlatformDnevna.png";
//import lgPlatformPodrumNovo from "../../img/pozadine/dnevnaSoba.png";

import policePlatform from "../../img/pozadine/polica.png";
import burePlatform from "../../img/pozadine/bure.png";


import tPlatform from "../../img/tPlatform.png";
import xtPlatform from "../../img/xtPlatform.png";
import { GenericObject } from "../GenericObject";
import { Player } from "../Player";
import { canvas } from "../canvas";
import { createImageAsync } from "../utils";
  
import { createDnevnaPlatforms } from "./Podaci/PlatformeDataDnevnaSoba";
import { createOsobeDnevna } from "./Podaci/DnevnaSobaOsobeData";
 
let blockTriImage 
let lgPlatformImage 
let tPlatformImage 
let xtPlatformImage  
let lgPlatformPodrumNovoImage
let policePlatformImage
let burePlatformImage


export async function initDnevnaSoba() {

  state.dosaoDoKraja = false;
  state.platforms.pop();
  stateDnevnaSoba.visitedDnevna = true;
  //state.player = new Player();
  // state.player.position.y = 50;
  // state.player.position.x =200;
  state.kalina.data.position.x = 300;
  state.kalina.data.position.y = 533;
  state.player.currentSprite = state.player.sprites.stand.right;

  
  state.currentLevel = 4;
  stateDnevnaSoba.keys = {
    right: {
      pressed: false,
    },
    left: {
      pressed: false,
    },
  };
//   stateFinalBoss.scrollOffset = 0;

  // state.game = {
  //   disableUserInput: false,
  // };

  blockTriImage = await createImageAsync(blockTri);
//   blockImage = await createImageAsync(block);
  //lgPlatformImage = await createImageAsync(images.levels[2].lgPlatform);
  lgPlatformImage = await createImageAsync(lgPlatform);
  lgPlatformPodrumNovoImage = await createImageAsync(lgPlatformPodrumNovo);
  policePlatformImage = await createImageAsync(policePlatform);
  burePlatformImage = await createImageAsync(burePlatform);

  tPlatformImage = await createImageAsync(tPlatform);
  xtPlatformImage = await createImageAsync(xtPlatform);
  const mdPlatformImage = await createImageAsync(images.levels[2].mdPlatform);

  let backgroundImage = await createImageAsync(background);
  
  stateDnevnaSoba.pozadine = [
      new GenericObject({
        x: -1,
        y: -1,
        image: backgroundImage, imageKey: 'backgroundImage'
      }),
     
    ];

  
   
//   stateFinalBoss.scrollOffset = 0;

  stateDnevnaSoba.dnevnaSobaOsobe = createOsobeDnevna();
  

   const platformsMap = [
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
    "lg",
 
  ];

  let platformDistance = 0;

 
//   stateDnevnaSoba.platforms = createDnevnaPlatforms(policePlatformImage,burePlatformImage, platformDistance);
  
 
    
  platformsMap.forEach((symbol) => {
    switch (symbol) {
      case "md":
        stateDnevnaSoba.platforms.push(
          new Platform({
            x: platformDistance,
            y: canvas.height - mdPlatformImage.height,
            image: mdPlatformImage,
            block: true,
            text: platformDistance,
          })
        );

        platformDistance += mdPlatformImage.width - 3;

        break;
      case "lg":
        stateDnevnaSoba.platforms.push(
          new Platform({
            x: platformDistance - 2,
            y: canvas.height - lgPlatformPodrumNovoImage.height,
            image: lgPlatformPodrumNovoImage,
            block: true,
            text: platformDistance,
          })
        );

        platformDistance += lgPlatformImage.width - 3;

        break;

      case "gap":
        platformDistance += 175;

        break;

      case "t":
        stateDnevnaSoba.platforms.push(
          new Platform({
            x: platformDistance,
            y: canvas.height - tPlatformImage.height,
            image: tPlatformImage,
            block: true,
          })
        );

        platformDistance += tPlatformImage.width - 2;

        break;

      
    }
  });
}