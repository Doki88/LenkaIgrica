import { Decurlija, Sofija } from "../Model/Sofija";
import { Helena } from "../Model/Decurlija/Helena";
import { Kalina } from "../Model/Decurlija/Kalina";
import { MicaYGaga } from "../Model/Decurlija/MicaYGaga";
import { Milica } from "../Model/Decurlija/Milica";
import { Ognjen } from "../Model/Decurlija/Ognjen";
import { Mihajlo } from "../Model/Mihajlo";

export function createDecurlija() {
  return { 
   
        data:new Sofija({
        position: {
            
          //x:400,
          x: 37000 + 7800,    
          y: 189,
        },
        velocity: {
          x: -11,   
          y: -11, 
        },
       
        distance: {
          limit: 500,
          traveled: 0,
        },
      }),
    }
}

export function createSofija() {
  return { 
   
        data:new Sofija({
        position: {
          //x: 9000 + 9000 + 450 -7400,
          x: 1200,
          //x:2433,
          y: 483,
        },
        velocity: {
          x: -11,
          y: -11, 
        },
       
        distance: {
          limit: 500,
          traveled: 0,
        },
      }),
    }
}

// export function createMilica() {
//   return { 
   
//         data:new Milica({
//         position: {
//           //x: 9000 + 9000 + 450 -7400,
//           x: 1300,
//           //x:2433,
//           y: 430,
//         },
//         velocity: {
//           x: -11,
//           y: -11, 
//         },
       
//         distance: {
//           limit: 500,
//           traveled: 0,
//         },
//       }),
//     }
// }

export function createMihajlo() {
  return { 
   
        data:new Mihajlo({
        x: 1400, y: 462
        // velocity: {
        //   x: -11,
        //   y: -11, 
        // },
       
 
      }),
    }
}

 

export function createKalina() {
  return { 
   
        data:new Kalina({
        position: {
          x: 600,
          //x:2433,
          y: 470,
        },
        velocity: {
          x: -11,
          y: -11, 
        },
       
        distance: {
          limit: 500,
          traveled: 0,
        },
      }),
    }
}


