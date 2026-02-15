import { audio } from "../audio";
import { c, canvas,platforms,
     player, popovi, selectLevel,  traktori, trees,zvoni} from "../canvas";
import { state, stateDnevnaSoba } from "../Podaci/State";
 import { KalinaCollisionDetection, PlatformCollisionDetection } from "./CollisionDetections";
import { drawText, handleDialogues, handleSceneMovement } from "./Funkcije";
 import { HandlePlatformsWhenLeftPressed, HandlePlatformsWhenRightPressed } from "./HandlePlatformsWhenLeftPressed";
import { moveAllLeft, moveAllRight, moveTraktoriLeft, moveTreesLeft } from "./MoveFunctions";
import { SpriteJump } from "./SpriteJump";
import { SpriteShooting } from "./SpriteShooting";
import { updateAll } from "./UpdateFunctions";

let animationIdLevel1;

export function animate() {
  
  state.playerCounter++;
  state.hitSide = false;

  
   
    // if(state.firstPlay)
    // handleSceneMovement(state.playerCounter, platforms, trees, traktori, kosnice,
    //   kuce, popovi, zvoni, milorad, player, state.keys 
    // );

    animationIdLevel1 = requestAnimationFrame(animate);
 
    c.fillStyle = "white";
    c.fillRect(0, 0, canvas.width, canvas.height);

    updateAll();

     //console.log(state.animating)

    if(state.traktori[9].position.x < 340 && !stateDnevnaSoba.visitedDnevna){
      goToHouse()
    }
      
    //console.log('tu sam: '+state.traktori[9].position.x)
      
    if(state.firstPlay)
        handleDialogues(state.playerCounter, c, drawText);
  
    if (state.game.disableUserInput) return;

    // scrolling code starts
    
    if (state.keys.right.pressed && state.player.position.x < 400) {
      //console.log('sade sam tu')
      state.player.velocity.x = state.player.speed;
    } else if (
      (state.keys.left.pressed && state.player.position.x > 100) ||
      (state.keys.left.pressed && state.scrollOffset === 0 && state.player.position.x > 0)
    ) {
      state.player.velocity.x = -state.player.speed;
    } else {
      state.player.velocity.x = 0;

      // scrolling code
       
      if (state.keys.right.pressed) {
        HandlePlatformsWhenRightPressed();
        //HandleKalinaWhenRightPressed();

        if (!state.hitSide) {
          
          state.scrollOffset += state.player.speed;        
          moveAllLeft();
        }
      } else if (state.keys.left.pressed && state.scrollOffset > 0) {
          HandlePlatformsWhenLeftPressed();
          //HandleKalinaWhenLeftPressed();

          if (!state.hitSide) {
            state.scrollOffset -= player.speed;
            moveAllRight();
          }
      }
    }

    // console.log('player:'+state.player.position.x)
    // console.log('kalina:'+state.kalina.data.position.x)
    // platform collision detection
    
    PlatformCollisionDetection(state.platforms, state.fireFlowers);
        //console.log('platforme u animate: '+state.platforms.length)
    if(state.kalina)
      KalinaCollisionDetection();

      // lose condition
      if (state.player.position.y > canvas.height) {
        audio.die.play();
        
        //selectLevel(currentLevel);
        selectLevel(1);

      }
    // sprite switching
    SpriteShooting();

    SpriteJump();
  
} // animation loop ends

export function stopAnimate() {
  cancelAnimationFrame(animationIdLevel1);
  state.animating = false;
}

function goToHouse(){
   if(state.currentLevel === 1){
      state.lastPlayerX = state.player.position.x;
      state.lastPlayerY = state.player.position.y;
      selectLevel(4);
    } else if(state.currentLevel === 4 ) {
      stateDnevnaSoba.helpVar = true;
      state.player.position.x = state.lastPlayerX;
      state.player.position.y = state.lastPlayerY;
      selectLevel(1);
    }
}



 