import { c } from "../../canvas";
import { stateDnevnaSoba } from "../../Podaci/State";

 
export function handleDnevnaDialogues(drawText) {
  if (stateDnevnaSoba.dnevnaCounter > 200 && stateDnevnaSoba.dnevnaCounter < 700 ) {
    drawText(c, "To su Lenka i Kalina.", 300, 100);
    drawText(c, "Hvala Bogu da ste dobro.", 300, 150);
  } else if (stateDnevnaSoba.dnevnaCounter > 700 && stateDnevnaSoba.dnevnaCounter < 1200) {
    drawText(c, "Jeste li videle svinje?", 300, 100);
    drawText(c, "Jeste li čule šta se desilo?", 300, 150);
  }
  else if (stateDnevnaSoba.dnevnaCounter > 1200 && stateDnevnaSoba.dnevnaCounter < 1700) {
    drawText(c, "Nismo ih videle, ali baba Bilja", 100, 100);
    drawText(c, "i deda Zoran su nam rekli šta se desilo.", 100, 150);
  }
  else if (stateDnevnaSoba.dnevnaCounter > 1700 && stateDnevnaSoba.dnevnaCounter < 2200) {
    drawText(c, "Dobro je da ste uspele da udjete u kuću.", 300, 100);
    drawText(c, "Mihajlo i Sofija se još nisu vratili.", 300, 150);
  }
    else if (stateDnevnaSoba.dnevnaCounter > 2200 && stateDnevnaSoba.dnevnaCounter < 2700) {
    drawText(c, "Otišli su da se igraju i sada ne znamo gde su.", 300, 100);
     
  }
    else if (stateDnevnaSoba.dnevnaCounter > 2700 && stateDnevnaSoba.dnevnaCounter < 3200) {
    drawText(c, "O neeeee, moram da ih pronadjem što pre.", 100, 100);
    drawText(c, "Ko zna šta te svinje mogu da im urade.", 100, 150);
  }
    else if (stateDnevnaSoba.dnevnaCounter > 3200 && stateDnevnaSoba.dnevnaCounter < 3700) {
    drawText(c, "Ne lupaj gluposti Lenka, ti si samo mala devojčica.", 300, 100);
    drawText(c, "Šta ti možeš da uradiš.", 300, 150);
  }
   else if (stateDnevnaSoba.dnevnaCounter > 3700 && stateDnevnaSoba.dnevnaCounter < 4200) {
    drawText(c, "Mama znam da se brineš, ali moram da ih pronadjem.", 100, 100);
    drawText(c, "Uskoro se vraćam sa Mihajlom i Sofijom.", 100, 150);
  }
   else if (stateDnevnaSoba.dnevnaCounter > 4200 && stateDnevnaSoba.dnevnaCounter < 4700) {
    drawText(c, "Čuvaj se Lenkaaaaaa.", 300, 100);
    
  }
   
}

 

 
 
