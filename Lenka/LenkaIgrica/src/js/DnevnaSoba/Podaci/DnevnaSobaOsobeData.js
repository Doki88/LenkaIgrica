import { Darko, Maja, Sandra } from "../Model/DnevnaOsobe";

 
export function createOsobeDnevna() {
  return [
  new Darko({
          position: {
             
             x: 900,
            y: 322,
          },
       
        }), 
   new Maja({
          position: {
             
             x: 800,
            y: 363,
          },
       
        }),  
     new Sandra({
          position: {
             
             x: 600,
            y: 293,
          },
       
        }),        
        
         
  ];
}

 
 


 