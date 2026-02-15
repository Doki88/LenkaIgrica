import { ZoranIBilja } from "../Model/ZoranIBilja";
// import { Zvone } from "../Model/Zvone";

export function createZoranIBilja() {
  // return [
  // new Milorad({
  //         position: {
  //           x: 10100,
  //           y: 340,
  //         },
  //         velocity: {
  //           x: -0.3,
  //           y: 0,
  //         },
  //         distance: {
  //           limit: 30000,
  //           traveled: 0,
  //         },
  //       }),
       
  // ];

    return { 
     
          data:new ZoranIBilja({
           position: {
            x: 7500,
             //x: 444,
            y: 370,
          },
          velocity: {
            x: -0.3,
            y: 0,
          },
          distance: {
            limit: 30000,
            traveled: 0,
          },
        }),
      }
}
