let score = 0;
let cps = 0;
let ovenCost = 15;
let ovenCount = 0;
let chefCost = 100;
let chefCount = 0;


document.getElementById("click-target").onclick = function() { /*poängen uppdateras varje klick*/
    score = score + 1;
    update();
  };

document.getElementById("buy-oven").onclick = function() { /*uppdaterar när man köper en ugn*/
    if (score >= ovenCost){
        score = score - ovenCost
        ovenCount = ovenCount +1
        cps = cps +1
        ovenCost = Math.round(ovenCost * 1.5);
        update();
    }
};

document.getElementById("buy-chef").onclick = function(){ /*uppdaterar så att kostnaden minskar när man köper en chef*/
    if (score >= chefCost){
        score = score - chefCost
        chefCount = chefCount +1
        cps = cps + 15
        chefCost = Math.round(chefCost * 1.75); /*uppdaterar priset varje gång man köper*/
        update();
    }

};

setInterval(function(){ /* Intervall så att man får score varje sekund när man köpt item*/
 score = score + cps;
 update();
}, 1000);

function update(){ /* alla funktioner uppdateras*/
    document.getElementById("oven-count").textContent = ovenCount;
  document.getElementById("oven-cost").textContent = ovenCost;
  document.getElementById("chef-count").textContent = chefCount;
  document.getElementById("cps").textContent = cps;
  document.getElementById("chef-cost").textContent = chefCost;
  document.getElementById("score").textContent = score;

}


