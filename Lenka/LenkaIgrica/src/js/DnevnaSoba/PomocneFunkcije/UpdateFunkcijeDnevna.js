import { audio } from "../../audio";
import { c, canvas, selectLevel } from "../../canvas";
import { Particle } from "../../Particle";
import { state, stateDnevnaSoba, stateFinalBoss, statePodrum } from "../../Podaci/State";
import { drawText } from "../../PomocneFunkcije/Funkcije";
import { updateParticles } from "../../PomocneFunkcije/UpdateFunctions";
import { objectsTouch } from "../../utils";
   
 
export function updateAllDnevna(){
      updatePozadine();
      updatePlatforms();
      updatePlayer();
    //   updateVepar();
      updateParticles();
      updateOsobeDnevna();
      updateKalina()
}

function updatePozadine(){
    
    stateDnevnaSoba.pozadine.forEach((genericObject) => {
        genericObject.update();
        genericObject.velocity.x = 0;
      });
}
function updatePlatforms(){     
   stateDnevnaSoba.platforms.forEach((platform) => {
        platform.update();
        platform.velocity.x = 0;
    });
 }

 function updateOsobeDnevna(){     
   stateDnevnaSoba.dnevnaSobaOsobe.forEach((osoba) => {
        osoba.update();
       // osoba.velocity.x = 0;
    });
 }


// function updateKobasice(){
//       statePodrum.kobasice.forEach((kobasica, i) => {
//          if (
//            objectsTouch({
//              object1: state.player,
//              object2: kobasica,
//            })
//          ) {
//            audio.obtainPowerUp.play();
//            //player.powerUps.fireFlower = true;
//            setTimeout(() => {
//              statePodrum.kobasice.splice(i, 1);
//            }, 0);
//          } else kobasica.update();
//        });
//  }

function updatePlayer(){
    state.player.update();
 }
function updateKalina(){
      if(state.kalina){
        
         state.kalina.data.update();
         
      }
 }
 