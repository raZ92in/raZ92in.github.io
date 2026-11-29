/**
* Template Name: MyResume
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

function PridetiIgudi() {

  const igudziai = [
    {Pavadinimas: "VAIRUOTOJO PAŽYMĖJIMAS", Busena: "Planuojama", XP: 25},
    {Pavadinimas: "DOKTORANTŪROS STUDIJOS", Busena: "Planuojama", XP: 15},
    {Pavadinimas: "HTML", Busena: "Mokomasi", XP: 5},
    {Pavadinimas: "CSS", Busena: "Mokomasi", XP: 45},
    {Pavadinimas: "MATEMATINĖ ANALIZĖ", Busena: "Mokomasi", XP: 35},
    {Pavadinimas: "VBE", Busena: "Atlikta", XP: 60},
    {Pavadinimas: "PROGRAMAVIMAS C", Busena: "Atlikta", XP: 60}
  ]
  let BendrasXP = 0;
  let BendrasXPtext = document.getElementById('bendrasXPtext');
  let BXP = document.createElement('h2');
  BXP.id = 'XPskaicius';
  BXP.innerHTML = '120';
  BendrasXPtext.appendChild(BXP);
  let DefaultLygis = 2;
  let DefaultRangas = 'Praktikantas';
  let DefaultLygisText = document.createElement('h2');
  DefaultLygisText.innerHTML = DefaultLygis;
  DefaultLygisText.id = 'XPskaicius';
  document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
  let DefaultRangasText = document.createElement('h2');
  DefaultRangasText.innerHTML = DefaultRangas;
  DefaultRangasText.id = 'XPskaicius';
  document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
  for (let i = 0; i < igudziai.length; i++) {
    let igudis = igudziai[i];
    if (igudis.Busena === 'Planuojama') {
      let planai = document.getElementById('planned');
      let planas = document.createElement('div');
      let planasXP = document.createElement('p');
      let PlanoPavadinimas = document.createElement('h3');
      PlanoPavadinimas.id = 'PlanoPavadinimas';
      let pasirinkimas1 = document.createElement('button');
      let pasirinkimas2 = document.createElement('button');
      let pasirinkimas3 = document.createElement('button');
      pasirinkimas1.id = 'pasirinkimoMygtukasP';
      pasirinkimas2.id = 'pasirinkimoMygtukasP';
      pasirinkimas3.id = 'pasirinkimoMygtukasP';
      pasirinkimas3.addEventListener("click", (event) => {
        let pasiekimai = document.getElementById('done');
        let pasiekimas = document.createElement('div');
        let pasiekimasXP = document.createElement('p');
		    let PasiekimoPavadinimas = document.createElement('h6');
        PasiekimoPavadinimas.id = 'PlanoPavadinimas';
        let pasirinkimas1 = document.createElement('button');
        let pasirinkimas2 = document.createElement('button');
        let pasirinkimas3 = document.createElement('button');
        pasirinkimas1.innerHTML = 'Planuojama';
        pasirinkimas2.innerHTML = 'Mokomasi';
        pasirinkimas3.innerHTML = 'Atlikta';
        pasirinkimas1.id = 'pasirinkimoMygtukasP';
        pasirinkimas2.id = 'pasirinkimoMygtukasP';
        pasirinkimas3.id = 'pasirinkimoMygtukasP';
        pasiekimas.id = 'pasiekimas';
        PasiekimoPavadinimas.innerHTML = igudis.Pavadinimas;
        pasiekimasXP.innerHTML =  'XP: ' + igudis.XP;
        pasiekimasXP.id = 'dalykasXP';
        pasiekimai.appendChild(pasiekimas);
        pasiekimas.appendChild(PasiekimoPavadinimas);
        PasiekimoPavadinimas.appendChild(pasiekimasXP);
        let Mygtukai = document.createElement('div');
        pasiekimasXP.appendChild(Mygtukai)
        Mygtukai.appendChild(pasirinkimas1);
        Mygtukai.appendChild(pasirinkimas2);
        Mygtukai.appendChild(pasirinkimas3);
        planas.remove();
        let igudisXP = igudis.XP;
        BendrasXP += igudisXP;
        let BendrasXPtext = document.getElementById('bendrasXPtext');
        // let BXP = document.createElement('h2');
        BXP.innerHTML = BendrasXP;
        BXP.id = 'XPskaicius';
        BendrasXPtext.appendChild(BXP);
        if (BendrasXP < 50) {
          let DefaultLygis = 1;
          let DefaultRangas = 'Pradedantysis';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = (BendrasXP / 50) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 50 && BendrasXP < 150) {
          let DefaultLygis = 2;
          let DefaultRangas = 'Praktikantas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 50) / (150 - 50)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 150 && BendrasXP < 300) {
          let DefaultLygis = 3;
          let DefaultRangas = 'Specialistas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 150) / (300 - 150)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else {
          let DefaultLygis = 4;
          let DefaultRangas = 'Profesionalas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = 100;
          document.getElementById('termometras2').style.width = '1350px';
        }
      });
      pasirinkimas2.addEventListener("click", (event) => {
        let dalykai = document.getElementById('learning');
        let dalykas = document.createElement('div')
        let dalykasXP = document.createElement('p');
        let DalykoPavadinimas = document.createElement('h6');
        DalykoPavadinimas.id = 'PlanoPavadinimas';
        let pasirinkimas1 = document.createElement('button');
        let pasirinkimas2 = document.createElement('button');
        let pasirinkimas3 = document.createElement('button');
        pasirinkimas1.innerHTML = 'Planuojama';
        pasirinkimas2.innerHTML = 'Mokomasi';
        pasirinkimas3.innerHTML = 'Atlikta';
        pasirinkimas1.id = 'pasirinkimoMygtukasP';
        pasirinkimas2.id = 'pasirinkimoMygtukasP';
        pasirinkimas3.id = 'pasirinkimoMygtukasP';
        dalykas.id = 'dalykas';
        DalykoPavadinimas.innerHTML = igudis.Pavadinimas;
        dalykasXP.innerHTML = 'XP: ' + igudis.XP;
        dalykasXP.id = 'dalykasXP';
        dalykai.appendChild(dalykas);
        dalykas.appendChild(DalykoPavadinimas);
        DalykoPavadinimas.appendChild(dalykasXP);
        let Mygtukai = document.createElement('div');
        dalykasXP.appendChild(Mygtukai)
        Mygtukai.appendChild(pasirinkimas1);
        Mygtukai.appendChild(pasirinkimas2);
        Mygtukai.appendChild(pasirinkimas3);
        planas.remove();
      });
      pasirinkimas1.innerHTML = 'Planuojama';
      pasirinkimas2.innerHTML = 'Mokomasi';
      pasirinkimas3.innerHTML = 'Atlikta';
      planas.id = 'planas';
      PlanoPavadinimas.innerHTML = igudis.Pavadinimas;
      planasXP.innerHTML = 'XP: ' + igudis.XP;
	    planasXP.id = 'planasXP';
      planai.appendChild(planas);
      planas.appendChild(PlanoPavadinimas);
      PlanoPavadinimas.appendChild(planasXP);
      let Mygtukai = document.createElement('div');
      planasXP.appendChild(Mygtukai)
      Mygtukai.appendChild(pasirinkimas1);
      Mygtukai.appendChild(pasirinkimas2);
      Mygtukai.appendChild(pasirinkimas3);
    } else if (igudis.Busena === 'Mokomasi') {
      let dalykai = document.getElementById('learning');
      let dalykas = document.createElement('div')
      let dalykasXP = document.createElement('p');
      let DalykoPavadinimas = document.createElement('h6');
      DalykoPavadinimas.id = 'PlanoPavadinimas';
      let pasirinkimas1 = document.createElement('button');
      let pasirinkimas2 = document.createElement('button');
      let pasirinkimas3 = document.createElement('button');
      pasirinkimas1.id = 'pasirinkimoMygtukasP';
      pasirinkimas2.id = 'pasirinkimoMygtukasP';
      pasirinkimas3.id = 'pasirinkimoMygtukasP';
      pasirinkimas1.addEventListener("click", (event) => {
        let planai = document.getElementById('planned');
        let planas = document.createElement('div');
        let planasXP = document.createElement('p');
        let PlanoPavadinimas = document.createElement('h6');
        PlanoPavadinimas.id = 'PlanoPavadinimas';
        let pasirinkimas1 = document.createElement('button');
        let pasirinkimas2 = document.createElement('button');
        let pasirinkimas3 = document.createElement('button');
        pasirinkimas1.innerHTML = 'Planuojama';
        pasirinkimas2.innerHTML = 'Mokomasi';
        pasirinkimas3.innerHTML = 'Atlikta';
        pasirinkimas1.id = 'pasirinkimoMygtukasP';
        pasirinkimas2.id = 'pasirinkimoMygtukasP';
        pasirinkimas3.id = 'pasirinkimoMygtukasP';
        planas.id = 'planas';
        PlanoPavadinimas.innerHTML = igudis.Pavadinimas;
        planasXP.innerHTML = 'XP: ' + igudis.XP;
        planasXP.id = 'planasXP';
        planai.appendChild(planas); 
        planas.appendChild(PlanoPavadinimas);
        PlanoPavadinimas.appendChild(planasXP);
        let Mygtukai = document.createElement('div');
        planasXP.appendChild(Mygtukai)
        Mygtukai.appendChild(pasirinkimas1);
        Mygtukai.appendChild(pasirinkimas2);
        Mygtukai.appendChild(pasirinkimas3);
        dalykas.remove();
      });
      pasirinkimas3.addEventListener("click", (event) => {
        let pasiekimai = document.getElementById('done');
        let pasiekimas = document.createElement('div');
        let pasiekimasXP = document.createElement('p');
        let PasiekimoPavadinimas = document.createElement('h6');
        PasiekimoPavadinimas.id = 'PlanoPavadinimas';  
        let pasirinkimas1 = document.createElement('button');
        let pasirinkimas2 = document.createElement('button');
        let pasirinkimas3 = document.createElement('button');
        pasirinkimas1.innerHTML = 'Planuojama';
        pasirinkimas2.innerHTML = 'Mokomasi';
        pasirinkimas3.innerHTML = 'Atlikta';
        pasirinkimas1.id = 'pasirinkimoMygtukasP';
        pasirinkimas2.id = 'pasirinkimoMygtukasP';
        pasirinkimas3.id = 'pasirinkimoMygtukasP';
        pasiekimas.id = 'pasiekimas';
        PasiekimoPavadinimas.innerHTML = igudis.Pavadinimas;
        pasiekimasXP.innerHTML = 'XP: ' + igudis.XP;
        pasiekimasXP.id = 'pasiekimasXP';
        pasiekimai.appendChild(pasiekimas);
        pasiekimas.appendChild(PasiekimoPavadinimas);
        PasiekimoPavadinimas.appendChild(pasiekimasXP);
        let Mygtukai = document.createElement('div');
        pasiekimasXP.appendChild(Mygtukai)
        Mygtukai.appendChild(pasirinkimas1);
        Mygtukai.appendChild(pasirinkimas2);
        Mygtukai.appendChild(pasirinkimas3);
        dalykas.remove();
        let igudisXP = igudis.XP;
        BendrasXP += igudisXP;
        let BendrasXPtext = document.getElementById('bendrasXPtext');
        // let BXP = document.createElement('h2');
        BXP.innerHTML = BendrasXP;
        BXP.id = 'XPskaicius';
        BendrasXPtext.appendChild(BXP);
        if (BendrasXP < 50) {
          let DefaultLygis = 1;
          let DefaultRangas = 'Pradedantysis';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = (BendrasXP / 50) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 50 && BendrasXP < 150) {
          let DefaultLygis = 2;
          let DefaultRangas = 'Praktikantas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 50) / (150 - 50)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 150 && BendrasXP < 300) {
          let DefaultLygis = 3;
          let DefaultRangas = 'Specialistas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 150) / (300 - 150)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else {
          let DefaultLygis = 4;
          let DefaultRangas = 'Profesionalas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = 100;
          document.getElementById('termometras2').style.width = '1350px';
        }
      });
      pasirinkimas1.innerHTML = 'Planuojama';
      pasirinkimas2.innerHTML = 'Mokomasi';
      pasirinkimas3.innerHTML = 'Atlikta';
      dalykas.id = 'dalykas';
      DalykoPavadinimas.innerHTML = igudis.Pavadinimas;
      dalykasXP.innerHTML = 'XP: ' + igudis.XP;
	    dalykasXP.id = 'dalykasXP';
      dalykai.appendChild(dalykas);
      dalykas.appendChild(DalykoPavadinimas);
      DalykoPavadinimas.appendChild(dalykasXP);
      let Mygtukai = document.createElement('div');
      dalykasXP.appendChild(Mygtukai)
      Mygtukai.appendChild(pasirinkimas1);
      Mygtukai.appendChild(pasirinkimas2);
      Mygtukai.appendChild(pasirinkimas3);
    } else {
      let igudisXP = igudis.XP;
      BendrasXP += igudisXP;
      let pasiekimai = document.getElementById('done');
      let pasiekimas = document.createElement('div');
      let pasiekimasXP = document.createElement('p');
      let PasiekimoPavadinimas = document.createElement('h6');
      PasiekimoPavadinimas.id = 'PlanoPavadinimas';
      let pasirinkimas1 = document.createElement('button');
      let pasirinkimas2 = document.createElement('button');
      let pasirinkimas3 = document.createElement('button');
      pasirinkimas1.id = 'pasirinkimoMygtukasP';
      pasirinkimas2.id = 'pasirinkimoMygtukasP';
      pasirinkimas3.id = 'pasirinkimoMygtukasP';
      pasirinkimas1.addEventListener("click", (event) => {
        let planai = document.getElementById('planned');
        let planas = document.createElement('div');
        let planasXP = document.createElement('p');
        let PlanoPavadinimas = document.createElement('h6');
        PlanoPavadinimas.id = 'PlanoPavadinimas';
        let pasirinkimas1 = document.createElement('button');
        let pasirinkimas2 = document.createElement('button');
        let pasirinkimas3 = document.createElement('button');
        pasirinkimas1.innerHTML = 'Planuojama';
        pasirinkimas2.innerHTML = 'Mokomasi';
        pasirinkimas3.innerHTML = 'Atlikta';
        pasirinkimas1.id = 'pasirinkimoMygtukasP';
        pasirinkimas2.id = 'pasirinkimoMygtukasP';
        pasirinkimas3.id = 'pasirinkimoMygtukasP';
        planas.id = 'planas';
        PlanoPavadinimas.innerHTML = igudis.Pavadinimas;
        planasXP.innerHTML = 'XP: ' + igudis.XP;
        planasXP.id = 'planasXP';
        planai.appendChild(planas);
        planas.appendChild(PlanoPavadinimas);
        PlanoPavadinimas.appendChild(planasXP);
        let Mygtukai = document.createElement('div');
        planasXP.appendChild(Mygtukai)
        Mygtukai.appendChild(pasirinkimas1);
        Mygtukai.appendChild(pasirinkimas2);
        Mygtukai.appendChild(pasirinkimas3);
        pasiekimas.remove();
        BendrasXP -= igudisXP;
        let BendrasXPtext = document.getElementById('bendrasXPtext');
        // let BXP = document.createElement('h2');
        BXP.innerHTML = BendrasXP;
        BXP.id = 'XPskaicius';
        BendrasXPtext.appendChild(BXP);
        if (BendrasXP < 50) {
          let DefaultLygis = 1;
          let DefaultRangas = 'Pradedantysis';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = (BendrasXP / 50) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 50 && BendrasXP < 150) {
          let DefaultLygis = 2;
          let DefaultRangas = 'Praktikantas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 50) / (150 - 50)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 150 && BendrasXP < 300) {
          let DefaultLygis = 3;
          let DefaultRangas = 'Specialistas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 150) / (300 - 150)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else {
          let DefaultLygis = 4;
          let DefaultRangas = 'Profesionalas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = 100;
          document.getElementById('termometras2').style.width = '1350px';
        }
      });
      pasirinkimas2.addEventListener("click", (event) => {
        let dalykai = document.getElementById('learning');
        let dalykas = document.createElement('div')
        let dalykasXP = document.createElement('p');
        let DalykoPavadinimas = document.createElement('h6');
        DalykoPavadinimas.id = 'PlanoPavadinimas';
        let pasirinkimas1 = document.createElement('button');
        let pasirinkimas2 = document.createElement('button');
        let pasirinkimas3 = document.createElement('button');
        pasirinkimas1.innerHTML = 'Planuojama';
        pasirinkimas2.innerHTML = 'Mokomasi';
        pasirinkimas3.innerHTML = 'Atlikta';
        pasirinkimas1.id = 'pasirinkimoMygtukasP';
        pasirinkimas2.id = 'pasirinkimoMygtukasP';
        pasirinkimas3.id = 'pasirinkimoMygtukasP';
        dalykas.id = 'dalykas';
        DalykoPavadinimas.innerHTML = igudis.Pavadinimas;
        dalykasXP.innerHTML = 'XP: ' + igudis.XP;
        dalykasXP.id = 'dalykasXP';
        dalykai.appendChild(dalykas);
        dalykas.appendChild(DalykoPavadinimas);
        DalykoPavadinimas.appendChild(dalykasXP);
        let Mygtukai = document.createElement('div');
        dalykasXP.appendChild(Mygtukai)
        Mygtukai.appendChild(pasirinkimas1);
        Mygtukai.appendChild(pasirinkimas2);
        Mygtukai.appendChild(pasirinkimas3);
        pasiekimas.remove();
        BendrasXP -= igudisXP;
        let BendrasXPtext = document.getElementById('bendrasXPtext');
        // let BXP = document.createElement('h2');
        BXP.innerHTML = BendrasXP;
        BXP.id = 'XPskaicius';
        BendrasXPtext.appendChild(BXP);
        if (BendrasXP < 50) {
          let DefaultLygis = 1;
          let DefaultRangas = 'Pradedantysis';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = (BendrasXP / 50) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 50 && BendrasXP < 150) {
          let DefaultLygis = 2;
          let DefaultRangas = 'Praktikantas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 50) / (150 - 50)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else if (BendrasXP >= 150 && BendrasXP < 300) {
          let DefaultLygis = 3;
          let DefaultRangas = 'Specialistas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = ((BendrasXP - 150) / (300 - 150)) * 1350;
          let procentasString = procentas.toString() + 'px';
          document.getElementById('termometras2').style.width = procentasString;
        } else {
          let DefaultLygis = 4;
          let DefaultRangas = 'Profesionalas';
          // let RangoTekstas = document.createElement('h2');
          DefaultRangasText.innerHTML = DefaultRangas;
          DefaultRangasText.id = 'XPskaicius';
          // let LygioTekstas = document.createElement('h2');
          DefaultLygisText.innerHTML = DefaultLygis;
          DefaultLygisText.id = 'XPskaicius';
          document.getElementById('bendrasXPtext1').appendChild(DefaultLygisText);
          document.getElementById('bendrasXPtext2').appendChild(DefaultRangasText);
          let procentas = 100;
          document.getElementById('termometras2').style.width = '1350px';
        }
      });
      pasirinkimas1.innerHTML = 'Planuojama';
      pasirinkimas2.innerHTML = 'Mokomasi';
      pasirinkimas3.innerHTML = 'Atlikta';
      pasiekimas.id = 'pasiekimas';
      PasiekimoPavadinimas.innerHTML = igudis.Pavadinimas;
      pasiekimasXP.innerHTML = 'XP: ' + igudis.XP;
	    pasiekimasXP.id = 'pasiekimasXP';
      pasiekimai.appendChild(pasiekimas);
      pasiekimas.appendChild(PasiekimoPavadinimas);
      PasiekimoPavadinimas.appendChild(pasiekimasXP);
      let Mygtukai = document.createElement('div');
      pasiekimasXP.appendChild(Mygtukai)
      Mygtukai.appendChild(pasirinkimas1);
      Mygtukai.appendChild(pasirinkimas2);
      Mygtukai.appendChild(pasirinkimas3);
    }
  }
  
}

PridetiIgudi()

function myFunction() {
  const form = {
    Vardas: document.getElementById('vardas').value,
    Pavarde: document.getElementById('pavarde').value,
    ElPastas: document.getElementById('elPastas').value,
    Adresas: document.getElementById('adresas').value,
    Telefonas: document.getElementById('telefonas').value
  };

  console.log(form);
  
  if (form.Vardas != '' && form.Pavarde != '' && form.ElPastas != '' && form.Adresas != '' && form.Telefonas != '') {
    let VardoRodymas = "Vardas: " + form.Vardas;
    document.getElementById('vardasdisp').innerHTML = VardoRodymas;
    let PavardesRodymas = 'Pavarde: ' + form.Pavarde;
    document.getElementById('pavardedisp').innerHTML = PavardesRodymas;
    let TelefonoRodymas = "Tel. nr.: " + form.Telefonas;
    document.getElementById('telefonasdisp').innerHTML = TelefonoRodymas;
    let ElPastoRodymas = "El. pastas: " + form.ElPastas;
    document.getElementById('elpastasdisp').innerHTML = ElPastoRodymas;
    let vidurkis = (parseFloat(document.getElementById('paslaugukokybe').value) + parseFloat(document.getElementById('pristatymolaikas').value) + parseFloat(document.getElementById('lukesciuatitikimas').value)) / 3;
    let VardPavardVertinimoRodymas = document.getElementById('vardas').value + '_' + document.getElementById('pavarde').value + ': ' + vidurkis;
    document.getElementById('vidurkisdisp').innerHTML = VardPavardVertinimoRodymas;
  }
}

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  // const selectTyped = document.querySelector('.typed');
  // if (selectTyped) {
  //   let typed_strings = selectTyped.getAttribute('data-typed-items');
  //   typed_strings = typed_strings.split(',');
  //   new Typed('.typed', {
  //     strings: typed_strings,
  //     loop: true,
  //     typeSpeed: 100,
  //     backSpeed: 50,
  //     backDelay: 2000
  //   });
  // }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();