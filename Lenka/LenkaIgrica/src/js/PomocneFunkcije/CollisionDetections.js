import { gravity } from "../canvas";
import { state, stateDnevnaSoba } from "../Podaci/State";
import { hitBottomOfPlatform, hitSideOfKalina, hitSideOfPlatform, isOnTopOfPlatform, isOnTopOfPlatformCircle } from "../utils";
 
// platform collision detection
export function PlatformCollisionDetection(platforms, fireFlowers) {
        //  if(stateDnevnaSoba.helpVar)
       
      //console.log('platformi ima: ' + platforms.length)
     
      platforms.forEach((platform) => {
        
        if (
          isOnTopOfPlatform({
            object: state.player,
            platform,
          })
        ) {
         
        //  if(stateDnevnaSoba.helpVar)
            // console.log('dobro je to ba')
          state.player.velocity.y = 0;
         
             
              

        }

       
        if( isOnTopOfPlatform({
              object: state.mihajlo.data,
              platform,
            })){
                state.mihajlo.data.velocity.y = 0
        }
        // if(stateDnevnaSoba.helpVar)
        //     console.log('to sam ja:'+state.player.velocity.y)
        if (
          platform.block &&
          hitBottomOfPlatform({
            object: state.player,
            platform,
          })
        ) {
          //  if(stateDnevnaSoba.helpVar)
          //   console.log('usa sum')
          state.player.velocity.y = -state.player.velocity.y;
        }
    
        if (
          platform.block &&
          hitSideOfPlatform({
            object: state.player,
            platform,
          })
        ) {
          //console.log('usao sam')
          state.player.velocity.x = 0;
          
           if(platform.IsKontejner){
                  
               if (state.keys.right.pressed )
                platform.velocity.x = state.player.speed;

                if(state.keys.left.pressed)
                  platform.velocity.x = - state.player.speed;

            }
        }
    
        // particles bounce
        state.particles.forEach((particle, index) => {
          if (
            isOnTopOfPlatformCircle({
              object: particle,
              platform,
            })
          ) {
            const bounce = 0.9;
            particle.velocity.y = -particle.velocity.y * 0.99;
    
            if (particle.radius - 0.4 < 0) state.particles.splice(index, 1);
            else particle.radius -= 0.4;
          }
    
          if (particle.ttl < 0) state.particles.splice(index, 1);
        });
    
        state.goombas.forEach((goomba) => {
          if (
            isOnTopOfPlatform({
              object: goomba,
              platform,
            })
          )
            goomba.velocity.y = 0;
        });
    
        state.hedgehoges.forEach((hedgehoge) => {
          if (
            isOnTopOfPlatform({
              object: hedgehoge,
              platform,
            })
          )
            hedgehoge.velocity.y = 0;
        });

        
        fireFlowers.forEach((fireFlower) => {
          if (
            isOnTopOfPlatform({
              object: fireFlower,
              platform,
            })
          )
            fireFlower.velocity.y = 0;
        });


      });
}

 export function KalinaCollisionDetection() {

  if(hitSideOfKalina({
            object: state.player,
            kalina: state.kalina.data,
          })){
  
            //console.log('strefio sam')
            state.hitKalina = true
  } else{
            state.hitKalina = false
  }
  // console.log('dosao sam do kraja')
 
}