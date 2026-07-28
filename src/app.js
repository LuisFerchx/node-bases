const { emailTemplate } = require("./js-foundation/01-template");

require("./js-foundation/02-destructuring");

require("./js-foundation/03-callbacks");

require("./js-foundation/04-arrows");

require("./js-foundation/05-factory");

const { getPokemonById } = require("./js-foundation/06-promise");

getPokemonById(1).then((pokemon) => console.log(pokemon));
