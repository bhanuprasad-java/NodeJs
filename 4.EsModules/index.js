// ✅ Correct (Import the function name only, then call it with () )
import { product1 , product2 , product} from "./Product.js";

// ✅ Correct (Import the function name only, then call it with () )
// we can give any name to the function becuse we are only importing one staement from that file.
// but we have to call it with the same name as we imported it.
import Bhanu from "./Recipe.js"

Bhanu()
console.log(product1)
console.log(product2)
product()

// npm init : is used to create a package.json file in the current directory. It initializes a new Node.js project with default settings.
// npm init -y : is used to create a package.json file in the current directory. It initializes a new Node.js project with default settings.