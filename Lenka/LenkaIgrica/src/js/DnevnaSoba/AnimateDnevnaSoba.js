 
import { c, canvas, selectLevel
     } from "../canvas";
 
 
import { state, stateDnevnaSoba, stateFinalBoss, statePodrum } from "../Podaci/State";
import { PlatformCollisionDetection } from "../PomocneFunkcije/CollisionDetections";
import { drawText } from "../PomocneFunkcije/Funkcije";
import { SpriteJump } from "../PomocneFunkcije/SpriteJump";
import { SpriteShooting } from "../PomocneFunkcije/SpriteShooting";
import { handleDnevnaDialogues } from "./PomocneFunkcije/HandleDnevnaDialogs";
 
 import { updateAllDnevna } from "./PomocneFunkcije/UpdateFunkcijeDnevna";

let animationDnevnaSoba;

export function animateDnevnaSoba() {
  
  state.playerCounter++;
  state.hitSide = false;
  state.firstPlay = false;
  state.player.currentSprite = state.player.sprites.stand.right;

  
  
 
    animationDnevnaSoba = requestAnimationFrame(animateDnevnaSoba);

    c.fillStyle = "white";
    c.fillRect(0, 0, canvas.width, canvas.height);

     
     updateAllDnevna();

     handleDnevnaDialogues(drawText);
     stateDnevnaSoba.dnevnaCounter ++;

    PlatformCollisionDetection(stateDnevnaSoba.platforms, statePodrum.kobasice);

    if(stateDnevnaSoba.dnevnaCounter === 4700){
        state.player.position.x = state.lastPlayerX;
        state.player.position.y = state.lastPlayerY;

        state.keys.right.pressed = false;
        selectLevel(1);
    }  
  
    if (stateDnevnaSoba.animating) return;
   
    if (state.keys.right.pressed && state.player.position.x < 900) {
      state.player.velocity.x = state.player.speed;
    } else if (
      (state.keys.left.pressed && state.player.position.x > 100) ||
      (state.keys.left.pressed && stateFinalBoss.scrollOffset === 0 && state.player.position.x > 0)
    ) {
      state.player.velocity.x = -state.player.speed;
    } else {
      state.player.velocity.x = 0;

      // scrolling code
       if (state.keys.right.pressed && state.player.position.x < 400) {
      state.player.velocity.x = state.player.speed;
    } else if (
      (state.keys.left.pressed && state.player.position.x > 100) ||
      (state.keys.left.pressed && stateFinalBoss.scrollOffset === 0 && state.player.position.x > 0)
    ) {
      state.player.velocity.x = -state.player.speed;
    
    }


                    
     
    }
    // platform collision detection
    //console.log('evo i mene ')
   

     
    // sprite switching
    SpriteShooting();

    SpriteJump();
  
} // animation loop ends

export function stopAnimateDnevnaSoba() {
  cancelAnimationFrame(animationDnevnaSoba);
  stateDnevnaSoba.animating = false;
}

 



 