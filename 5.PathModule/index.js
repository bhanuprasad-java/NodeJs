// Path Module : path module provides utilities for working with file and directory paths
// The path module can be accessed using the require() function. It is a built-in module in Node.js, so you don't need to install it separately.
// The path module provides several useful methods for working with file and directory paths, such as path.join(), path.resolve(), path.basename(), path.dirname(), and more. It helps in handling and transforming file paths in a platform-independent way.

const path1 = require('path'); // Importing the path module
console.log(path1); // Displaying the path module object

// 1.basename() -- last portion of the path (ex : img.jpg , songs.mp3)
// The basename() method of the path module in Node.js is used to retrieve the last portion of a file path. It returns the file name or directory name from the given path, excluding any leading directory components. This method is useful when you want to extract the file name or directory name from a complete file path.

// console.log(path1.basename("e:/private/girlfriend/photos/img.jpg"))
// console.log(path1.basename("c:/Users/documents/songs.mp3"))
// console.log(path1.basename(__filename))
// console.log(path1.basename(__filename, ".js"))
// __filename : -- The __filename variable in Node.js represents the absolute path of the currently executing file. It provides the full path to the file, including the file name and extension. This variable is useful for obtaining the file's location within the file system and can be used for various purposes, such as logging, debugging, or constructing file paths dynamically.



// 2.dirname : -- directory is simply another name for a folder. it will return the all the folders in the path except the last portion of the path. (like : e:/private/girlfriend/photos)
//  The dirname() method of the path module in Node.js is used to retrieve the directory name from a given file path. It returns the directory portion of the path, excluding the file name and extension. This method is useful when you want to extract the directory path from a complete file path.

// console.log(path1.dirname("e:/private/girlfriend/photos/img.jpg"))
// console.log(path1.dirname("c:/Users/documents/songs.mp3"))
// console.log(path1.dirname(__filename))



// 3.extname() : -- used to return extenstion of the path. (like : .jpg , .mp3 , .mp4)
// The extname() method of the path module in Node.js is used to retrieve the file extension from a given file path. It returns the portion of the path that represents the file extension, including the leading dot (.) character. This method is useful when you want to extract the file extension from a complete file path.

// console.log(path1.extname("e:/private/girlfriend/photos/img.jpg"))
// console.log(path1.extname("c:/Users/documents/songs.mp3"))
// console.log(path1.extname("c:/Users/documents/)")) // Output : "" (empty string) because there is no extension in the path

// 4.join() : it will join the paths.
//  -- join all the given path segments together using the platform-specific separator as a delimiter, then normalizes the resulting path. This method is useful when you want to construct a file path by combining multiple path segments.

// console.log(path1.join("e:/private/girlfriend/photos", "img.jpg"))
// console.log(path1.join("e:/private/girlfriend/photos", "img.jpg", "..")) // Output : e:/private/girlfriend/photos/ (Becuse image.jpg is also treated as a segment to step out of, rather then realizing it's a file)
// console.log(path1.join("e:/private/girlfriend/photos", "img.jpg", ".." , ".." )) 
// console.log(path1.join("e:/private/girlfriend/photos/img.jpg", "..")) // Output : e:/private/girlfriend/photos (Becuse image.jpg is also treated as a segment to step out of, rather then realizing it's a file)
// console.log(path1.join(__filename)) //C:\Users\bhanu\OneDrive\Documents\WebDevopment\Node JS\3.Modules\PathModule\index.js
// console.log(path1.join(__filename, "..")) //C:\Users\bhanu\OneDrive\Documents\WebDevopment\Node JS\3.Modules\PathModule

// .. : -- The double dot (..) in a file path represents the parent directory. (ex : e:/private/girlfriend/photos/img.jpg will become e:/private/girlfriend after removing the last portion of the path)
// like going back to the previous folder in the path. 



// 5.normalize() : will noramlize the path by removing unvanted characters and will return the correct path. 
// It will remove the extra slashes, dots, etc. from the path and will return the correct path.


// console.log(path1.normalize("e:/private/girlfriend/photos/../img.jpg"))
// console.log(path1.normalize("e:/private///girlfriend/photos/./img.jpg"))



// 6.parse() : it will convert path into an Object.
//  -- The parse() method of the path module in Node.js is used to parse a given file path into its individual components. It returns an object containing properties such as root, dir, base, ext, and name, which represent different parts of the path. This method is useful when you want to extract specific information from a file path.

// console.log(path1.parse("e:/private/girlfriend/photos/img.jpg"))
// console.log(path1.parse(__filename))

// Output :
//   root: 'C:\\',
//   dir: 'C:\\Users\\bhanu\\OneDrive\\Documents\\WebDevopment\\Node JS\\3.Modules\\PathModule',
//   base: 'index.js',
//   ext: '.js',
//   name: 'index'