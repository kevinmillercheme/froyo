// function taken from "stats" workshop and refigured for string values //

function convertListToElements(commaSeparatedNames) {
  const flavorInput = commaSeparatedNames.split(","); // splitting string of flavors into array of flavors, prompt knows what to make on the prompt window and what is the entry
  return flavorInput; // NOTE: the functionality for parsing integers wasnt needed here and the function could be shortened greatly
}

let userInput = prompt(
    "Enter froyo flavors",
    "vanilla,vanilla,vanilla,strawberry,coffee,coffee"
);

let flavorParsed = convertListToElements(userInput);
console.log(flavorParsed);

let flavorOccurance = {}; // initialization of histogram object

// function containing counting histogram with an input of an array containing values to be counted, returning an object
function countFlavors(arrayOfNames) {
    for (let i=0; i<flavorParsed.length; i++) { // setting up for loop to iterate across entire length of flavor array
        let flavor = flavorParsed[i]; // stating that for each run, the flavor variable is set to the flavor at that index of the array
        if (flavorOccurance[flavor]) { // if this flavor is already in the object, increment its occurance quantity up by 1
            flavorOccurance[flavor]++; // the actual incrementation
        } else {
            flavorOccurance[flavor] = 1; // if this flavor is NOT in the object, create it and set its occurance quantity to 1
        }
    }
    return flavorOccurance
}

let flavRepeats = countFlavors(flavorParsed); // passing parsed names into function for name counting
console.log(flavRepeats); // printing the final object with occurance values