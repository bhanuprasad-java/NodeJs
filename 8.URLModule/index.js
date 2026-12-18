// ! URL Module :

const { URL } = require("url");

let myUrl = new URL(
  "https://www.teabraek.com:8080/product/powder/chai/?search=cahi&price=250#products",
);

// ? 1.protocol : used to return the protocol of the URL.

console.log(myUrl.protocol); // https:

// ? 2.hostname : used to retun the URL's hostname

console.log(myUrl.hostname); // www.teabreak.com

// ? 3.port : returns the port

console.log(myUrl.port); // 8080

// ? 4.host : return the host : hostname + port.

console.log(myUrl.host); // www.teabraek.com:8080

// ? 5.pathname : it will retun the path

console.log(myUrl.pathname); // /product/powder/chai/

// ? 6.search : it will return the search

console.log(myUrl.search); //  op : ?search=cahi&price=250

// ? 7.hash : returns the Hash

console.log(myUrl.hash); // #products

// ? 8.href : it will return the total URL.

console.log(myUrl.href); // https://www.teabraek.com:8080/product/powder/chai/?search=cahi&price=250#products

// ? 9.searchParams : used to search and modify the Seach in URL. and it will rwtuen that in the form of Object.

// console.log(myUrl.searchParams); // returns a Object.

// * get() : it will get the Object from Search.

console.log(myUrl.searchParams.get("search")); //cahi
console.log(myUrl.searchParams.get("price")); // 250.
console.log(myUrl.searchParams.get("Department")); // null. becuse it's not present there.

// * set() : sets (or) modifies  and adds the value in the Seach.

myUrl.searchParams.set("place", "dilsuknager");
myUrl.searchParams.set("search", "20");

console.log(myUrl.search); // op : ?search=20&price=250&place=dilsuknager

// * append() : only adds the value it will not modify.\

myUrl.searchParams.append("weight", "200g");
console.log(myUrl.search); // op : ?search=20&price=250&place=dilsuknager&weight=200g

// * has() : it will return boleean format . it will tell wether that will have or not in that serch.

console.log(myUrl.searchParams.has("weight")); // true.

// * keys() : returns the keys in the Search.

console.log(myUrl.searchParams.keys()); // URLSearchParams Iterator { 'search', 'price', 'place', 'weight' }

// * values() : returns the values in the Seach.

console.log(myUrl.searchParams.values()); // URLSearchParams Iterator { '20', '250', 'dilsuknager', '200g' }

// ! toString vs toJSON

// ? toString : will converts to String

console.log(myUrl.toString()); // https://www.teabraek.com:8080/product/powder/chai/?search=20&price=250&place=dilsuknager&weight=200g#products

// ? toJSON : (JavaScript Object Notation) will convert to JavaScript String. both are same .

console.log(myUrl.toJSON()); // https://www.teabraek.com:8080/product/powder/chai/?search=20&price=250&place=dilsuknager&weight=200g#products
