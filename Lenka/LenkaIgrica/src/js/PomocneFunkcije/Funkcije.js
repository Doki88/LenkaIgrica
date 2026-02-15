 import { state, stateFinalBoss } from "../Podaci/State";


/**
 * Draw text on canvas, optionally centered or at custom coords.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} text
 * @param {number} x — the x coordinate to draw text (interpreted per textAlign)
 * @param {number} y — the y coordinate to draw text (interpreted per textBaseline)
 * @param {object} [options]
 * @param {string} [options.font] — e.g. "48px sans-serif"
 * @param {string} [options.color] — fill color
 * @param {boolean} [options.outline] — whether to use `strokeText` instead of `fillText`
 * @param {string} [options.outlineColor]
 * @param {string} [options.align] — horizontal alignment: "left"/"center"/"right"/etc.
 * @param {string} [options.baseline] — vertical baseline: "top", "middle", "bottom", etc.
 */
export function drawText(ctx, text, x, y, options = {}) {
  const {
    font = "25px sans-serif",
    color = "black",
    outline = false,
    outlineColor = "black",
    align = "left",
    baseline = "alphabetic",
  } = options;

  ctx.save();

  ctx.font = font;
  ctx.textAlign = align;          // controls how x is interpreted :contentReference[oaicite:0]{index=0}
  ctx.textBaseline = baseline;    // controls how y is interpreted (top, middle, bottom, etc.) :contentReference[oaicite:1]{index=1}

  if (outline) {
    ctx.strokeStyle = outlineColor;
    ctx.strokeText(text, x, y);
  } else {
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  ctx.restore();
}

// dialogues.js

export function handleDialogues(playerCounter, c, drawText) {
  if (state.playerCounter < 500) {
    drawText(c, "Lenka i Kalina su došle za praznike u Srbiju.", 100, 100);
    drawText(c, "Baba Jasa i deda Miro su se preselili na selo.", 100, 150);
  } else if (state.playerCounter > 500 && state.playerCounter < 1000) {
    drawText(c, "Tamo su se igrale u prirodi sa životinjama.", 100, 100);
    drawText(c, "A trebali su da dodju i Mihajlo i Sofija.", 100, 150);
  }
}



export function handleBabaJasaDijalog(dosaoDoCrkveCounter, c, drawText) {
  
  
  if (state.dosaoDoCrkveCounter < 500) {
    drawText(c, "Ćao baba i deda.", 100, 100);
    drawText(c, "Jeste li vredni.", 100, 150);
  } else if (state.dosaoDoCrkveCounter > 500 && state.dosaoDoCrkveCounter < 1000) {
    drawText(c, "Pozdrav devojke.", 450, 100);
    drawText(c, "Evo malo smo radili u plasteniku.", 450, 150);
  } else if (state.dosaoDoCrkveCounter > 1000 && state.dosaoDoCrkveCounter < 1500) {
    drawText(c, "Šta vi radite?", 450, 100);
    
  } else if (state.dosaoDoCrkveCounter > 1500 && state.dosaoDoCrkveCounter < 2000) {
    drawText(c, "Ništa, evo malo se šetamo.", 100, 100);
    drawText(c, "Danas je tako lep i sunčan dan.", 100, 150);
  }  else if (state.dosaoDoCrkveCounter > 2000 && state.dosaoDoCrkveCounter < 2500) {
    drawText(c, "O, to je lepo. ", 450, 100);
    drawText(c, "Uživajte i pazite da se ne izgubite.", 450, 150);
  } else if (state.dosaoDoCrkveCounter > 2500 && dosaoDoCrkveCounter < 3000) {
    drawText(c, "Ne plašite se, ja sam već velika devojčica. ", 100, 100);
    drawText(c, "Idemo sad mi, vidimo se.", 100, 150);
  } else if (dosaoDoCrkveCounter > 3000 && state.dosaoDoCrkveCounter < 3500) {
    drawText(c, "Ćao devojke, vidimo se. ", 450, 100);
    // drawText(c, "Nas dvoje smo došli ovde da se pomolimo.", 450, 150);
    // drawText(c, "Jer sada samo Gospod može da nam pomogne.", 450, 200);
   
  // } else if (state.dosaoDoCrkveCounter > 3500 && state.dosaoDoCrkveCounter < 4000) {
  //   drawText(c, "Oooooo neeeeee. Mojeee sekeeee. ", 100, 100);
  //   drawText(c, "Ali, ne brinite se ja ću da ih pronađem. ", 100, 150);
  // } else if (state.dosaoDoCrkveCounter > 4000 && state.dosaoDoCrkveCounter < 4500) {
  //   drawText(c, "Sine ne budi blesav. Ti si samo mali dečak.", 450, 100);
  //   drawText(c, "Ostaćeš ovde sa mnom i tatom.", 450, 150);
  // } else if (state.dosaoDoCrkveCounter > 4500 && state.dosaoDoCrkveCounter < 5000) {
  //   drawText(c, "Majko znam da se brineš, ali ne mogu da te poslušam.", 100, 100);
  //   drawText(c, "Oprosti mi molim te,ali moram da idem.", 100, 150);  
  // } else if (state.dosaoDoCrkveCounter > 5000 && state.dosaoDoCrkveCounter < 5500) {
  //   drawText(c, "Sada sve zavisi od mene. Obećavam ti da ", 100, 100);
  //   drawText(c, "će uskoro cela porodica biti na okupu.", 100, 150);  
  // } else if (state.dosaoDoCrkveCounter > 5500 && state.dosaoDoCrkveCounter < 6000) {
  //   drawText(c, "I obriši te suze molim te.", 100, 100);
  //   drawText(c, "Ne plače se za junakom.", 100, 150);  
  //   drawText(c, "Vidimo se uskoro.", 100, 200);  
  // } else if (state.dosaoDoCrkveCounter > 6000 && state.dosaoDoCrkveCounter < 6500) {
  //   drawText(c, "Čuvaaaaj seeee sine moj jedni.", 450, 100);
   
    } 

    

}


export function handleZokiAndBiljaDijalog( c, drawText) {
  
  
   if (state.dosaoDoZokijaCounter > 150 && state.dosaoDoZokijaCounter < 650) {
    drawText(c, "Vidi Kalina, to su baba Bilja i deda Zoran.", 100, 100);
    drawText(c, "Ćao, nije valjda da vec idete kući.", 100, 150);
   } else if (state.dosaoDoZokijaCounter > 650 && state.dosaoDoZokijaCounter < 1150) {
    drawText(c, "Ćao devojke.", 450, 100);
    drawText(c, "Da, moramo da idemo u Beograd.", 450, 150);
  } else if (state.dosaoDoZokijaCounter > 1150 && state.dosaoDoZokijaCounter < 1750) {
    drawText(c, "I vi bežite brzo u kuću kod mame i tate.", 450, 100);
     drawText(c, "Desilo se nešto jako opasno.", 450, 150); 
  } else if (state.dosaoDoZokijaCounter > 1750 && state.dosaoDoZokijaCounter < 2250) {
    drawText(c, "Sa jedne farme u blizini su pobegle sve svinje.", 450, 100);
    drawText(c, "Sada su se rastrčale po celom selu i prave haos.", 450, 150);
    drawText(c, "Bežite odmah u kuću.", 450, 200);

   }  
  else if (state.dosaoDoZokijaCounter > 2250 && state.dosaoDoZokijaCounter < 2750) {
    drawText(c, "Oh, pa to je užasno. ", 100, 100);
    drawText(c, "Idemo u kuću, vidimo se posle.", 100, 150);
  }  else if (state.dosaoDoZokijaCounter > 2750 && state.dosaoDoZokijaCounter < 3250) {
       drawText(c, "Vidimo se devojke.", 450, 100);
  }
  //else if (state.dosaoDoCrkveCounter > 2500 && dosaoDoCrkveCounter < 3000) {
  //   drawText(c, "Ne plašite se, ja sam već velika devojčica. ", 100, 100);
  //   drawText(c, "Idemo sad mi, vidimo se.", 100, 150);
  // } else if (dosaoDoCrkveCounter > 3000 && state.dosaoDoCrkveCounter < 3500) {
  //   drawText(c, "Cao devojke, vidimo se. ", 450, 100);
 
   
  //   } 

    

   
}

// sceneLogic.js

 // sceneLogic.js

// export function handleSceneMovement(
//   playerCounter,
//   platforms,
//   trees,
//   traktori,
//   kosnice,
//   kuce,
//   popovi,
//   zvoni,
//   milorad,
//   player,
//   keys
// ) {
   

//   if (state.playerCounter > 980 && state.playerCounter < 1050) {
//     // [...genericObjects, ...platforms, ...trees, ...traktori, ...kosnice, ...kuce, ...popovi, ...zvoni, ...miloradi].forEach((obj) => {
//     //   obj.velocity.x = -1;
//     //   obj.update();
//     // });
   


//     state.player.currentSprite = state.player.sprites.run.right;

//     state.keys.right.pressed = true;
//     //////////////////////////
//     //player.position.x += 1;

//   } else if (state.playerCounter > 1050  && state.playerCounter < 4500) {
//      // if (
//     //   !keys.left.pressed &&
//     //   !keys.right.pressed &&
//     //   !keys.up?.pressed &&
//     //   !keys.down?.pressed
//     // ) {
//     //   player.currentSprite = player.sprites.stand.right;
//     // }
//     state.player.currentSprite = state.player.sprites.stand.right;
//     state.keys.right.pressed = false;  //4200
//   } else if (state.playerCounter > 4500 && state.playerCounter < 5100){
    

//         state.keys.right.pressed = true;
//         state.player.currentSprite =state. player.sprites.run.right;
//        // player.position.x += 1;
 
//   } else if (state.playerCounter > 5100 && state.playerCounter < 5400) {
//     // if (
//     //   !keys.left.pressed &&
//     //   !keys.right.pressed &&
//     //   !keys.up?.pressed &&
//     //   !keys.down?.pressed
//     // ) {
//     //   player.currentSprite = player.sprites.stand.right;
//     // }
//      state.keys.right.pressed = false;
//     state.player.currentSprite = state.player.sprites.stand.right;
//   }
// }

export function handleMihajloDijalog( c, drawText) {
  
  
   if (state.dosaoDoMihajlaCounter > 150 && state.dosaoDoMihajlaCounter < 650) {
    drawText(c, "Mihajloooo. Hvala Bogu da si dobro.", 100, 100);
    drawText(c, "Gde je Sofija?", 100, 150);
   } else if (state.dosaoDoMihajlaCounter > 650 && state.dosaoDoMihajlaCounter < 1150) {
    drawText(c, "Ćao Lenka.", 450, 100);
    drawText(c, "Sofija se sakrila ovde na jedan brežuljak.", 450, 150);
  } else if (state.dosaoDoMihajlaCounter > 1150 && state.dosaoDoMihajlaCounter < 1750) {
    drawText(c, "Jedan ogromni divlji vepar nas je jurio.", 380, 100);
     drawText(c, "Ja sam uspeo da pobegnem, a Sofija je ostala zarobljena.", 380, 150); 
  } else if (state.dosaoDoMihajlaCounter > 1750 && state.dosaoDoMihajlaCounter < 2250) {
    drawText(c, "Oh, pa to je užasno.", 100, 100);
    drawText(c, "Moramo da je spasimo. Odvedi me do nje.", 100, 150);
   }  
  else if (state.dosaoDoMihajlaCounter > 2250 && state.dosaoDoMihajlaCounter < 2750) {
    drawText(c, "Ajde prati me. ", 450, 100);
    drawText(c, "Nije daleko odavde.", 450, 150);
  }   
   
}


export function handleDecurlijaDialog(c) {
  
  if (state.dosaoDoKrajaCounter > 600 & state.dosaoDoKrajaCounter < 1100) {
    drawText(c, "Mihajlooo, Lenkaaaaaaa.", 450, 100);
    drawText(c, "Pomoziteee miiii.", 450, 150);
  } else if (state.dosaoDoKrajaCounter > 1100 && state.dosaoDoKrajaCounter < 1600) {
    drawText(c, "Sofija ne plaši se.", 100, 100);
    drawText(c, "Mi ćemo te spasiti.", 100, 150);
  } 
   else if (state.dosaoDoKrajaCounter > 1600 && state.dosaoDoKrajaCounter < 2100) {
    drawText(c, "Budite oprezni.", 450, 100);
    // drawText(c, "Da li ste dobro.", 100, 150);
  } 

  // else if (state.dosaoDoKrajaCounter > 2100 && state.dosaoDoKrajaCounter < 2600) {
  //   drawText(c, "Pobegli smo iz sela od svinja.", 450, 100);
  //   drawText(c, "Sakrlili smo se u kukuruzima.", 450, 150);
  // } 
  //  else if (state.dosaoDoKrajaCounter > 2600 && state.dosaoDoKrajaCounter < 3100) {
  //   drawText(c, "Onda se pojavio ovaj ogromni vepar", 450, 100);
  //   drawText(c, "i počeo da nas juri.", 450, 150);
   
  // } 
  // else if (state.dosaoDoKrajaCounter > 3100 && state.dosaoDoKrajaCounter < 3600) {
  //   drawText(c, "Popeli smo se ovde i ne smemo da sidjemo.", 450, 100);
  //   drawText(c, "Ne znamo šta da radimo.", 450, 150);
  // } 
  //  else if (state.dosaoDoKrajaCounter > 3600 && state.dosaoDoKrajaCounter < 4100) {
  //   drawText(c, "Ne brinite se. Ja ću da ga oteram.", 100, 100);
  // } 
  //  else if (state.dosaoDoKrajaCounter > 4100 && state.dosaoDoKrajaCounter < 4600) {
  //   drawText(c, "Budiiii oprezaaaaaan.", 450, 100);
  // } 


}

export function handleVeparJeGotovDijalog(c) {
  
  if (stateFinalBoss.brojacGotovogVepra > 300 & stateFinalBoss.brojacGotovogVepra < 800) {
    drawText(c, "Mihajlooo, Sofija. Sredila sam veprinu", 100, 100);
    drawText(c, "Možete da siđete.", 100, 150);
  } else if (stateFinalBoss.brojacGotovogVepra > 800 && stateFinalBoss.brojacGotovogVepra < 1300) {
    drawText(c, "Lenka spasila si naaaas.", 450, 100);
  } else if (stateFinalBoss.brojacGotovogVepra > 1300 && stateFinalBoss.brojacGotovogVepra < 1800) {
    drawText(c, "Ma dajte ljudi bio je to mačji kašalj.", 100, 100);
    drawText(c, "Neko je morao to da uradi.", 100, 150);
  }  else if (stateFinalBoss.brojacGotovogVepra > 1800 && stateFinalBoss.brojacGotovogVepra < 2300) {
    drawText(c, "Moramo da pronadjemo naše roditelje.", 450, 100);
    drawText(c, "Sigurno su jako zabrinuti.", 450, 150);
  }  else if (stateFinalBoss.brojacGotovogVepra > 2300 && stateFinalBoss.brojacGotovogVepra < 2800) {
    drawText(c, "Tako je. A moramo i da pomognemo u sredjivanju sela.", 100, 100);
    drawText(c, "Svinje su ga poprilično demolirale.", 100, 150);
  }  else if (stateFinalBoss.brojacGotovogVepra > 2800 && stateFinalBoss.brojacGotovogVepra < 3500) {
    drawText(c, "U pravu si, ali svi zajedno ćemo lako da sredimo sve.", 435, 100);
    drawText(c, "Ako ništa bar ćemo imati da jedemo svnijetinu", 435, 150);
    drawText(c, "narednih nekoliko godina.", 435, 200);
    drawText(c, "HAAHAHAHAHHAAHAHHAAHA", 435, 250);

  }  
 

}

