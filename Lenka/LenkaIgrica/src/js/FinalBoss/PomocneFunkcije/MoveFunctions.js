import { state, stateFinalBoss } from "../../Podaci/State";

export function moveAllLeft(){
   
    if(stateFinalBoss.brojacGotovogVepra < 200){
          return;
    }
    if(stateFinalBoss.brojacGotovogVepra >200 && stateFinalBoss.brojacGotovogVepra < 1350){
           moveSofijaLeft();
            
           moveMihajloLeft();
    }
   
 
}

export function moveSofijaLeft(){
     if(stateFinalBoss.sofija){
        stateFinalBoss.sofija.data.position.x -= 0.5;
     }
             
}



export function moveMihajloLeft(){
     if(stateFinalBoss.mihajlo)
             stateFinalBoss.mihajlo.data.position.x -= 0.5;
}

 