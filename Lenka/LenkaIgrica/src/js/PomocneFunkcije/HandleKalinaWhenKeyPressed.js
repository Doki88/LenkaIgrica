import { state, stateFinalBoss } from "../Podaci/State";
import { hitSideOfPlatform } from "../utils";

export function HandleKalinaWhenLeftPressed() {
  //console.log('sum tuj')
          
            //state.kalina.data.velocity.x = state.player.speed;
          
            // if (
            //   platform.block &&
            //   hitSideOfPlatform({
            //     object: state.player,
            //     platform,
            //   })
            // ) {
            //   state.platforms.forEach((platform) => {
            //     platform.velocity.x = 0;
            //     //   if(platform.IsKontejner){
                    
            //     //    platform.velocity.x = state.player.speed;
            //     // }
            //   });
    
            //   state.hitSide = true;
              
            // }
          
}

export function HandleKalinaWhenRightPressed() {
   
           //console.log('sum tuj')

            //state.kalina.data.velocity.x = -state.player.speed;
            state.kalina.data.position.x += state.player.speed;
            // if (
            //   platform.block &&
            //   hitSideOfPlatform({
            //     object: state.player,
            //     platform,
            //   })
            // ) {
            //   state.platforms.forEach((platform) => {
            //     platform.velocity.x = 0;
            //     if(platform.IsKontejner){
            //       //  console.log('nesto:' + state.player.speed)
            //        platform.velocity.x = state.player.speed;
            //     }
            //   });
               
            //   state.hitSide = true;
              
            // }
           
}


 