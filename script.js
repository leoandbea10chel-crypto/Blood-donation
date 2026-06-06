function getAdvice(){

let topic =
document.getElementById(
"topic").value;

let result =
document.getElementById(
"result");

if(topic==="Fever"){

result.innerHTML =

`
<h2>Fever</h2>

<p>
Drink plenty of water,
rest, and monitor temperature.
Seek medical care if symptoms worsen.
</p>
`;
}

else if(topic==="Cough"){

result.innerHTML =

`
<h2>Cough</h2>

<p>
Stay hydrated and avoid smoke.
Seek medical care if coughing lasts
for many days.
</p>
`;
}

else if(topic==="Diarrhea"){

result.innerHTML =

`
<h2>Diarrhea</h2>

<p>
Drink oral rehydration solution (ORS)
and plenty of fluids.
</p>
`;
}

else if(topic==="Malaria Prevention"){

result.innerHTML =

`
<h2>Malaria Prevention</h2>

<p>
Use mosquito nets and remove
standing water near homes.
</p>
`;
}

else if(topic==="First Aid"){

result.innerHTML =

`
<h2>First Aid</h2>

<p>
Clean wounds with clean water
and seek professional help for
serious injuries.
</p>
`;
}

}