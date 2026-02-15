import { state } from "../Podaci/State";
import { hitSideOfKalina, hitSideOfPlatform, zvoneTouch } from "../utils";

export function moveAllLeft(){
    moveTreesLeft();
    moveTraktoriLeft();
    moveKosniceLeft();
    moveKuceLeft();
    movePozadineLeft();
    moveKrmciLeft();
    moveHedgehogesLeft();
    movePopoviLeft();
    moveZvoniLeft();
    moveZoranAndBiljaLeft();
    
    moveBabaJasaLeft();
    moveVeparKojiStojiLeft();
    moveDecurlijaLeft();
    moveFireFlowersLeft();
    moveParticlesLeft();
    moveKalinaLeft();
    moveMihajloLeft();
}

export function moveTreesLeft(){
     state.trees.forEach((tree) => {
          tree.velocity.x = -state.player.speed;
        });
}

export function moveTraktoriLeft(){
     state.traktori.forEach((traktor) => {
        traktor.velocity.x = -state.player.speed;
        
        
                    // if (
                    //   traktor.block &&
                    //   hitSideOfPlatform({
                    //     object: state.player,
                    //     traktor,
                    //   })
                    // ) {
                     
                    //     traktor.velocity.x = 0;
                        
                    //     traktor.velocity.x = state.player.speed;
                         
                     
                       
                    //   state.hitSide = true;
                      
                    // }
                   
     });
}

export function moveKosniceLeft(){
     state.kosnice.forEach((kosnica) => {
          kosnica.velocity.x = -state.player.speed;
    });
}

function moveKuceLeft(){
     state.kuce.forEach((kuca) => {
          kuca.velocity.x = -state.player.speed;
        });
}

function movePozadineLeft(){
       state.pozadine.forEach((genericObject) => {
          genericObject.velocity.x = -state.player.speed * 0.66;
        });
}

function moveKrmciLeft(){
     state.goombas.forEach((goomba) => {
            goomba.position.x -= state.player.speed;
        });
}

function moveHedgehogesLeft(){
       state.hedgehoges.forEach((hedgehoge) => {
              hedgehoge.position.x -= state.player.speed;
        });
}

function movePopoviLeft(){
         state.popovi.forEach((pop) => {
                pop.position.x -= state.player.speed;
            }); 
}

function moveZvoniLeft(){
           state.zvoni.forEach((zvone) => {
                if ( !zvoneTouch({
                    object1: state.player,
                    object2: zvone,
                  })
                ) 
                 zvone.position.x -= state.player.speed;
                 
            });
}

function moveZoranAndBiljaLeft(){
    if(state.zoranIBilja)
        state.zoranIBilja.data.position.x -= state.player.speed;
}

function moveKalinaLeft(){
    if(state.kalina){
       if(!state.hitKalina)
           state.kalina.data.position.x -= state.player.speed;
       }
    }
       

function moveKumoviLeft(){
    if(state.kum && state.kuma){
             state.kum.data.position.x -= state.player.speed;
             state.kuma.data.position.x -= state.player.speed;
        }
}

function moveBabaJasaLeft(){
    if(state.babaJasa){
             state.babaJasa.data.position.x -= state.player.speed;
           
        }
}

function moveMihajloLeft(){
    if(state.mihajlo && !state.dosaoDoMihajlaIsSet){
             state.mihajlo.data.position.x -= state.player.speed;
           
        }
}

function moveVeparKojiStojiLeft(){
     if(state.veparKojiStoji){
         state.veparKojiStoji.vepar.position.x -= state.player.speed;
     }
}

function moveDecurlijaLeft(){
        if(state.decurlija){
           state.decurlija.data.position.x -= state.player.speed;
        }
}

 
function moveFireFlowersLeft(){
           state.fireFlowers.forEach((fireFlower) => {
          fireFlower.position.x -= state.player.speed;
        });
}
    
function moveParticlesLeft(){
        state.particles.forEach((particle) => {
            particle.position.x -= state.player.speed;
        });
}


export function moveAllRight(){
     moveTreesRight();
     moveTraktoriRight();
     moveKosniceRight();
     moveKuceRight();
     movePozadineRight();
     moveKrmciRight();
     moveHedgehogesRight();
     movePopoviRight();
     moveZvoniRight();
     moveZoranAndBiljaRight();
     // moveKumoviRight();
     moveBabaJasaRight();
     moveVeparKojiStojiRight();
     moveDecurlijaRigth();
     moveFireFlowersRight();
     moveParticlesRight();
     moveKalinaRight();
     moveMihajloRight();
}

function moveTreesRight() {
      state.trees.forEach((tree) => {
          tree.velocity.x = state.player.speed;
        });
}

function moveTraktoriRight() {
       state.traktori.forEach((traktor) => {
          traktor.velocity.x = state.player.speed;
        });
}

function moveKosniceRight() {
     state.kosnice.forEach((kosnica) => {
          kosnica.velocity.x = state.player.speed;
     });
}

function moveKuceRight() {
     state.kuce.forEach((kuca) => {
          kuca.velocity.x = state.player.speed;
     });
}

function movePozadineRight() {
     state.pozadine.forEach((genericObject) => {
          genericObject.velocity.x = state.player.speed * 0.66;
     });
}

function moveKrmciRight() {
       state.goombas.forEach((goomba) => {
          goomba.position.x += state.player.speed;
        });
}

function moveHedgehogesRight() {
        state.hedgehoges.forEach((hedgehoge) => {
          hedgehoge.position.x += state.player.speed;
        });
}

function movePopoviRight()    {
       state.popovi.forEach((pop) => {
            pop.position.x += state.player.speed;
        });
}

function moveZvoniRight() {
          state.zvoni.forEach((zvone) => {
            if ( !zvoneTouch({
                object1: state.player,
                object2: zvone,
              })
            )
           zvone.position.x += state.player.speed;
            
        });
}

function moveZoranAndBiljaRight() {
     if(state.zoranIBilja.data)
           state.zoranIBilja.data.position.x += state.player.speed;
}

function moveKalinaRight() {
     if(state.kalina.data){
                
          if(!state.hitKalina)
               state.kalina.data.position.x += state.player.speed;


          // if( hitSideOfKalina({
          //   object: state.player,
          //   kalina: state.kalina.data,
          // })){
          //      console.log('pogodio sam')
          // }
     }
         
}

function moveKumoviRight() {
         if(state.kum && state.kuma){
             state.kum.data.position.x += state.player.speed;
             state.kuma.data.position.x += state.player.speed;
        }
}

function moveBabaJasaRight() {
         if(state.babaJasa ){
             state.babaJasa.data.position.x += state.player.speed;
        }
}

function moveMihajloRight() {
         if(state.mihajlo && !state.dosaoDoMihajlaIsSet){
             state.mihajlo.data.position.x += state.player.speed;
        }
}

function moveVeparKojiStojiRight() {
        if(state.veparKojiStoji){
             state.veparKojiStoji.vepar.position.x += state.player.speed;
        }

}

function moveDecurlijaRigth() {
      if(state.decurlija.data){
          state.decurlija.data.position.x += state.player.speed;
       }
}

function moveFireFlowersRight() {
        state.fireFlowers.forEach((fireFlower) => {
          fireFlower.position.x += state.player.speed;
        });
}

function moveParticlesRight() {
       state.particles.forEach((particle) => {
          particle.position.x += state.player.speed;
        });
}
       