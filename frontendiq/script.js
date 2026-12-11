const topics = [
  {id:"html",name:"HTML Fundamentals",icon:"🌐",level:"Beginner",desc:"Structure websites with semantic HTML.",detail:"HTML gives every webpage its structure. Learn elements, attributes, forms, semantic tags and accessibility.",questions:[
    ["What does HTML stand for?",["HyperText Markup Language","HighText Machine Language","HyperTool Multi Language","Home Text Markup Language"],0,"HTML stands for HyperText Markup Language."],
    ["Which tag creates the largest heading?",["<head>","<h6>","<h1>","<heading>"],2,"h1 represents the highest-level heading."],
    ["Which element creates a hyperlink?",["<link>","<a>","<href>","<url>"],1,"The anchor element creates hyperlinks."],
    ["Which attribute provides alternative image text?",["src","title","alt","href"],2,"Alt text improves accessibility and provides fallback text."],
    ["Which tag creates an unordered list?",["<ol>","<li>","<ul>","<list>"],2,"ul creates a bulleted list."],
    ["Which element is used for a form?",["<input>","<form>","<fieldset>","<label>"],1,"The form element groups controls for user input."],
    ["Which tag inserts a line break?",["<break>","<lb>","<br>","<hr>"],2,"br creates a line break."],
    ["Which attribute opens a link in a new tab?",["target='_blank'","new='tab'","open='new'","tab='true'"],0,"target='_blank' opens a link in a new browsing context."],
    ["Which element represents navigation links?",["<section>","<nav>","<aside>","<footer>"],1,"nav represents a major navigation section."],
    ["Which declaration defines an HTML5 document?",["<html5>","<!DOCTYPE html>","<doctype>","<document>"],1,"The doctype declaration tells the browser to use standards mode."]
  ]},
  {id:"css",name:"CSS Fundamentals",icon:"🎨",level:"Beginner",desc:"Style beautiful and responsive interfaces.",detail:"CSS controls how web pages look. Learn selectors, box model, typography, colors and layout.",questions:[
    ["What does CSS stand for?",["Creative Style Sheets","Cascading Style Sheets","Computer Style Syntax","Colorful Style System"],1,"CSS means Cascading Style Sheets."],
    ["Which property changes text color?",["font-color","text-color","color","foreground"],2,"The color property sets the text color."],
    ["How do you select an element by ID?",[".header","#header","*header","header#"],1,"The # symbol selects an ID."],
    ["Which property controls space inside an element?",["margin","padding","border","gap"],1,"Padding is the space between content and border."],
    ["Which property makes text bold?",["font-weight","font-style","text-bold","weight"],0,"font-weight controls text thickness."],
    ["Which unit is relative to the root font size?",["px","em","rem","vh"],2,"rem is relative to the root element's font size."],
    ["Which property rounds corners?",["corner","border-round","border-radius","radius"],2,"border-radius creates rounded corners."],
    ["What does display:none do?",["Hides but keeps space","Removes element from layout","Makes transparent","Moves element"],1,"display:none removes the element from layout."],
    ["Which pseudo-class applies on hover?",[":focus",":active",":hover",":visited"],2,":hover applies when a pointer hovers over an element."],
    ["Which property controls stacking order?",["position","z-index","order","layer"],1,"z-index controls stacking order of positioned elements."]
  ]},
  {id:"flexbox",name:"CSS Flexbox",icon:"📐",level:"Intermediate",desc:"Master one-dimensional layouts.",detail:"Flexbox makes alignment and distribution of items easier along a row or column.",questions:[
    ["Which property activates Flexbox?",["position:flex","display:flex","flex:true","layout:flex"],1,"display:flex creates a flex formatting context."],
    ["Which property aligns items on the main axis?",["align-items","justify-content","align-content","place-items"],1,"justify-content aligns items along the main axis."],
    ["Which property aligns items on the cross axis?",["justify-content","align-items","flex-wrap","gap"],1,"align-items controls cross-axis alignment."],
    ["Which value reverses a row?",["row-reverse","reverse-row","column-reverse","flip"],0,"row-reverse reverses the main-axis direction."],
    ["Which property allows items to wrap?",["flex-flow","flex-wrap","wrap-items","line-wrap"],1,"flex-wrap controls whether flex items wrap."],
    ["What is flex-direction's default value?",["column","row","row-reverse","column-reverse"],1,"The default flex direction is row."],
    ["Which property adds space between flex items?",["spacing","margin","gap","padding"],2,"gap adds spacing between flex/grid items."],
    ["What does flex-grow control?",["Shrink speed","Ability to grow","Item order","Alignment"],1,"flex-grow defines how available space is distributed."],
    ["Which value centers items on the main axis?",["align-items:center","justify-content:center","text-align:center","margin:center"],1,"justify-content:center centers along the main axis."],
    ["What does flex-shrink control?",["How items shrink","How items grow","Text size","Item order"],0,"flex-shrink determines how items shrink when space is limited."]
  ]},
  {id:"grid",name:"CSS Grid",icon:"▦",level:"Intermediate",desc:"Build powerful two-dimensional layouts.",detail:"CSS Grid is designed for two-dimensional row and column layouts.",questions:[
    ["Which declaration creates a grid?",["display:grid","position:grid","grid:true","layout:grid"],0,"display:grid creates a grid container."],
    ["Which property defines columns?",["grid-columns","grid-template-columns","columns-template","column-layout"],1,"grid-template-columns defines the grid's column tracks."],
    ["What does 1fr represent?",["One fixed pixel","One fraction of available space","One row","One frame"],1,"fr distributes available space proportionally."],
    ["Which property defines row tracks?",["grid-template-rows","grid-row-size","rows-template","grid-height"],0,"grid-template-rows defines row sizes."],
    ["Which property creates spacing in a grid?",["grid-space","gap","grid-margin","track-gap"],1,"gap creates spacing between grid tracks."],
    ["What does repeat(3, 1fr) create?",["One wide column","Three equal columns","Three rows","Three gaps"],1,"It creates three equal fraction-sized tracks."],
    ["Which function fits columns automatically?",["auto-fit","auto-column","fit-grid","grid-fit"],0,"auto-fit helps repeat tracks fit available space."],
    ["Which property places an item across columns?",["grid-column","grid-area","column-span","grid-span"],0,"grid-column controls an item's column placement."],
    ["Can Grid handle rows and columns?",["No","Only columns","Yes","Only rows"],2,"Grid is a two-dimensional layout system."],
    ["Which property names grid areas?",["grid-name","grid-template-areas","grid-label","area-name"],1,"grid-template-areas defines named layout regions."]
  ]},
  {id:"javascript",name:"JavaScript Basics",icon:"⚡",level:"Beginner",desc:"Make websites interactive with JavaScript.",detail:"Learn variables, data types, operators, conditions, loops, functions and core programming logic.",questions:[
    ["Which keyword declares a block-scoped variable?",["var","let","define","dim"],1,"let declares a block-scoped variable."],
    ["Which operator checks strict equality?",["==","=","===","!="],2,"=== compares value and type without coercion."],
    ["Which data type represents true or false?",["String","Number","Boolean","Object"],2,"Boolean values are true or false."],
    ["How do you write a single-line comment?",["<!-- -->","//","/* */","##"],1,"Double slashes start a JavaScript single-line comment."],
    ["Which method prints to the console?",["print()","console.log()","echo()","write()"],1,"console.log outputs information to the console."],
    ["What does typeof return?",["A variable's type","Its value only","Its size","Its name"],0,"typeof returns a string describing the operand's type."],
    ["Which symbol is used for remainder?",["/","%","*","//"],1,"The modulo operator returns the remainder."],
    ["Which keyword stops a loop?",["stop","exit","break","return"],2,"break exits the nearest loop or switch."],
    ["What is an array?",["A collection of values","A CSS selector","A function","A browser"],0,"Arrays store ordered collections of values."],
    ["Which method adds an item to an array's end?",["pop()","shift()","push()","unshift()"],2,"push adds one or more elements to the end."]
  ]},
  {id:"functions",name:"JavaScript Functions",icon:"ƒ",level:"Beginner",desc:"Write reusable and clean code.",detail:"Functions package reusable logic. Learn declarations, expressions, parameters, return values and arrow functions.",questions:[
    ["Which keyword declares a function?",["method","function","def","func"],1,"function is used to declare a function."],
    ["What is a parameter?",["A value passed into a function definition","A return value","A loop","A variable type"],0,"Parameters are named inputs in a function definition."],
    ["What does return do?",["Repeats code","Sends a value back","Prints a value","Stops the browser"],1,"return ends function execution and provides a result."],
    ["Which syntax creates an arrow function?",["function =>","() => {}","-> {}","func() {}"],1,"Arrow functions use the => syntax."],
    ["What is a callback?",["A function passed to another function","A CSS class","An HTML tag","A loop"],0,"A callback is a function supplied as an argument."],
    ["What happens if a function has no return?",["Returns null","Returns false","Returns undefined","Throws always"],2,"A function without an explicit return yields undefined."],
    ["What is a default parameter?",["A fallback input value","A global variable","A loop condition","A return type"],0,"Default parameters provide values when arguments are omitted."],
    ["Can a function call itself?",["Never","Yes, recursion","Only in CSS","Only once"],1,"A recursive function calls itself."],
    ["What is an anonymous function?",["A function without a name","A private class","A named function","A loop"],0,"An anonymous function has no declared name."],
    ["What does a pure function do?",["Changes global state","Same input gives same output without side effects","Always uses DOM","Runs once"],1,"Pure functions avoid side effects and return predictable results."]
  ]},
  {id:"dom",name:"DOM Manipulation",icon:"🧩",level:"Intermediate",desc:"Connect JavaScript with webpage elements.",detail:"The DOM represents a page as a tree. Use JavaScript to select, create, update and remove elements.",questions:[
    ["What does DOM stand for?",["Document Object Model","Data Object Method","Digital Ordinance Model","Document Oriented Module"],0,"DOM means Document Object Model."],
    ["Which method selects an element by ID?",["querySelectorAll()","getElementById()","getByClass()","selectId()"],1,"getElementById selects an element using its ID."],
    ["Which method selects the first CSS match?",["querySelector()","getAll()","selectFirst()","queryAll()"],0,"querySelector returns the first matching element."],
    ["Which property changes text content safely?",["innerHTML","textContent","outerHTML","style"],1,"textContent sets or returns text content."],
    ["How do you listen for a click?",["onClick()","addEventListener('click', fn)","listen('click')","click.add()"],1,"addEventListener registers an event handler."],
    ["Which method creates a new element?",["newElement()","createElement()","makeNode()","appendElement()"],1,"document.createElement creates an element."],
    ["Which method adds a child node?",["appendChild()","addNode()","insert()","pushChild()"],0,"appendChild adds a node to the end of a parent."],
    ["What does classList.add() do?",["Adds a CSS class","Adds an HTML element","Adds an event","Adds an ID"],0,"classList.add adds a class to an element."],
    ["Which event fires when a form is submitted?",["change","submit","load","hover"],1,"The submit event fires on form submission."],
    ["What does preventDefault() do?",["Stops default browser behavior","Deletes an element","Stops all JavaScript","Reloads page"],0,"It prevents the browser's default action for an event."]
  ]},
  {id:"responsive",name:"Responsive Design",icon:"📱",level:"Intermediate",desc:"Make websites work on every screen.",detail:"Responsive design adapts layouts to different screen sizes using flexible units, media queries and fluid layouts.",questions:[
    ["What is responsive design?",["A fixed-width layout","A layout adapting to screen sizes","An animation","A database"],1,"Responsive interfaces adapt to different viewport sizes."],
    ["Which CSS feature targets screen sizes?",["@media","@screen","@responsive","@device"],0,"Media queries apply CSS based on device or viewport features."],
    ["What does mobile-first mean?",["Design mobile layout first","Only support mobile","Use mobile apps","Hide desktop content"],0,"Mobile-first starts with smaller screens and progressively enhances."],
    ["Which unit is relative to viewport width?",["px","rem","vw","pt"],2,"vw is one percent of viewport width."],
    ["What does max-width do?",["Sets a maximum width","Sets a minimum height","Changes font","Hides overflow"],0,"max-width limits how wide an element can become."],
    ["Which tag helps set the mobile viewport?",["meta viewport","mobile tag","screen tag","device tag"],0,"The viewport meta tag controls the layout viewport."],
    ["What is a breakpoint?",["A CSS error","A width where layout changes","A browser crash","A font size"],1,"Breakpoints define where responsive styles change."],
    ["Which layout tool is useful for flexible rows?",["Flexbox","Float only","Table only","Position fixed"],0,"Flexbox is useful for one-dimensional flexible layouts."],
    ["What does minmax() do in Grid?",["Sets a minimum and maximum track size","Creates media query","Changes colors","Hides a column"],0,"minmax defines a size range for a grid track."],
    ["Why use relative units?",["They adapt more easily","They disable zoom","They make pages static","They remove media queries"],0,"Relative units can scale with viewport or parent settings."]
  ]},
  {id:"animations",name:"CSS Animations",icon:"✨",level:"Intermediate",desc:"Bring interfaces to life with motion.",detail:"Use transitions, keyframes and transforms to create smooth, purposeful motion.",questions:[
    ["Which property controls animation duration?",["animation-time","animation-duration","duration","transition-speed"],1,"animation-duration defines how long an animation takes."],
    ["Which rule defines keyframes?",["@frames","@keyframes","@animate","@motion"],1,"@keyframes defines animation stages."],
    ["Which property rotates an element?",["rotate","transform","position","animation"],1,"transform: rotate() rotates an element."],
    ["Which property smooths a transition?",["transition","smooth","ease-only","motion"],0,"transition animates changes in CSS properties."],
    ["What does infinite mean in animation iteration?",["Runs forever","Runs once","Runs twice","Stops immediately"],0,"infinite repeats the animation indefinitely."],
    ["Which value moves an element upward?",["translateY(-10px)","rotateY(10px)","scaleY(-10px)","skewX(-10px)"],0,"A negative translateY moves an element upward."],
    ["What does ease-in do?",["Starts slowly","Ends slowly","Moves instantly","Repeats"],0,"ease-in starts the transition slowly."],
    ["Which property can delay animation start?",["animation-wait","animation-delay","delay-time","start-after"],1,"animation-delay postpones the start."],
    ["What does transform:scale(1.2) do?",["Enlarges element","Rotates element","Moves element","Hides element"],0,"scale(1.2) enlarges the element."],
    ["Why should motion respect reduced-motion preferences?",["Accessibility","SEO only","Faster images","Database safety"],0,"Reduced motion helps people sensitive to animation."]
  ]},
  {id:"sass",name:"Sass & CSS Architecture",icon:"🛠️",level:"Advanced",desc:"Organize styles for larger applications.",detail:"Explore Sass features, variables, nesting, mixins and maintainable CSS organization.",questions:[
    ["What is Sass?",["CSS preprocessor","JavaScript framework","Browser","Database"],0,"Sass extends CSS with features like variables and mixins."],
    ["Which symbol starts a Sass variable?",["#","$","@","%"],1,"Sass variables begin with $."],
    ["What is a mixin?",["Reusable style group","HTML element","Browser API","Color format"],0,"Mixins let you reuse groups of declarations."],
    ["What does nesting do?",["Places selectors inside other selectors","Creates JavaScript loops","Adds HTML","Minifies images"],0,"Nesting expresses relationships between selectors."],
    ["What is partial Sass file convention?",["Starts with underscore","Ends with .js","Uses uppercase","Has no extension"],0,"Sass partials commonly begin with an underscore."],
    ["Which directive imports a mixin?",["@include","@use","@extend","@media"],0,"@include inserts a mixin."],
    ["What does @extend do?",["Shares styles from another selector","Creates variable","Adds animation","Imports HTML"],0,"@extend shares styles between selectors."],
    ["What is the modern Sass module directive?",["@import","@use","@load","@module"],1,"@use is the modern Sass module system."],
    ["Why use design tokens?",["Consistent reusable values","More HTML tags","Disable CSS","Create database"],0,"Design tokens centralize reusable design decisions."],
    ["What is BEM?",["CSS naming methodology","JavaScript library","HTML parser","Browser engine"],0,"BEM stands for Block Element Modifier."]
  ]},
  {id:"typescript",name:"TypeScript",icon:"🔷",level:"Advanced",desc:"Add static types to JavaScript projects.",detail:"TypeScript adds a type system to JavaScript, helping catch many mistakes during development.",questions:[
    ["TypeScript is a superset of which language?",["Python","JavaScript","C++","PHP"],1,"TypeScript builds on JavaScript."],
    ["Which keyword defines a type alias?",["type","define","typedef","alias"],0,"The type keyword creates a type alias."],
    ["Which keyword defines an interface?",["interface","classType","shape","object"],0,"interface describes the shape of an object."],
    ["What does string represent?",["Text values","Numbers","True or false","Arrays"],0,"string is the type for text."],
    ["Which type accepts any value?",["never","any","void","unknown only"],1,"any disables many type checks."],
    ["What is a union type?",["A value that can be one of several types","A database union","A CSS selector","A function"],0,"Union types use the | operator."],
    ["What does optional property syntax use?",["!","?","&","*"],1,"A question mark marks a property as optional."],
    ["What does readonly do?",["Prevents reassignment through that property","Deletes property","Makes property private","Converts to string"],0,"readonly prevents reassignment after initialization."],
    ["What is type inference?",["Compiler derives a type from context","Manual casting only","Runtime validation","Code formatting"],0,"TypeScript can infer types from assigned values."],
    ["Does TypeScript run directly in browsers?",["Yes, as-is","No, it is typically compiled to JavaScript","Only with CSS","Only on servers"],1,"Browsers execute JavaScript, so TypeScript is compiled."]
  ]},
  {id:"git",name:"Git & GitHub",icon:"🐙",level:"Beginner",desc:"Track code changes and collaborate.",detail:"Git is a version control system. GitHub hosts repositories and supports collaboration.",questions:[
    ["What is Git?",["Version control system","Programming language","Browser","Database"],0,"Git tracks changes in files."],
    ["Which command initializes a repository?",["git start","git init","git create","git new"],1,"git init creates a new local repository."],
    ["Which command stages files?",["git add","git push","git pull","git commit"],0,"git add stages changes for commit."],
    ["Which command records staged changes?",["git save","git commit","git upload","git stage"],1,"git commit creates a snapshot."],
    ["Which command uploads commits to a remote?",["git push","git fetch","git status","git log"],0,"git push sends local commits to a remote repository."],
    ["Which command downloads and integrates remote changes?",["git clone","git pull","git add","git init"],1,"git pull fetches and integrates remote changes."],
    ["What is a branch?",["An independent line of development","A file","A password","A repository host"],0,"Branches let you develop features separately."],
    ["Which command shows working tree status?",["git check","git status","git info","git showall"],1,"git status shows changed and staged files."],
    ["What is a merge conflict?",["Conflicting edits Git cannot combine automatically","A failed login","A deleted repository","A syntax error"],0,"Conflicts need manual resolution."],
    ["What is GitHub?",["A cloud platform for Git repositories","A programming language","A code editor","An operating system"],0,"GitHub hosts Git repositories and collaboration tools."]
  ]},
  {id:"npm",name:"NPM & Package Management",icon:"📦",level:"Intermediate",desc:"Manage libraries and project dependencies.",detail:"Learn package.json, dependencies, scripts, package installation and version management.",questions:[
    ["What does npm stand for?",["Node Package Manager","New Program Mode","Node Project Method","Network Package Module"],0,"npm is the package manager commonly used with Node.js."],
    ["Which command creates package.json interactively?",["npm create","npm init","npm start","npm build"],1,"npm init creates a package.json file."],
    ["Where are dependencies listed?",["package.json","index.html","README only","node.exe"],0,"package.json records project metadata and dependencies."],
    ["Which command installs dependencies?",["npm install","npm remove","npm run","npm init"],0,"npm install installs dependencies."],
    ["What is package-lock.json for?",["Records exact dependency tree versions","Stores passwords","Contains CSS","Starts server"],0,"It helps reproduce dependency installations."],
    ["What does npm run dev do?",["Runs the dev script if defined","Deletes dependencies","Publishes app","Creates Git branch"],0,"It executes the dev script from package.json."],
    ["What is a devDependency?",["A package used during development","A production database","A browser setting","An HTML tag"],0,"Development dependencies support build and development tooling."],
    ["What is semantic versioning?",["MAJOR.MINOR.PATCH version scheme","A CSS syntax","A Git command","A file format"],0,"Semantic versioning communicates compatibility changes."],
    ["What does npx commonly do?",["Executes package binaries","Edits HTML","Creates Git commits","Starts browser"],0,"npx can run package executables."],
    ["Why avoid committing node_modules?",["It is large and can be reinstalled from package files","It breaks HTML","It stores Git history","It contains source CSS only"],0,"Dependencies are restored from package manifests and lockfiles."]
  ]},
  {id:"async",name:"Async JavaScript",icon:"⏳",level:"Advanced",desc:"Understand promises and asynchronous code.",detail:"Learn event loop concepts, callbacks, promises, async/await and error handling.",questions:[
    ["What is asynchronous code?",["Code that can continue without waiting for an operation to finish","Code that never runs","CSS animation","HTML parsing"],0,"Asynchronous work allows other code to proceed while waiting."],
    ["What is a Promise?",["An object representing eventual completion or failure","A loop","A variable declaration","A DOM node"],0,"Promises represent pending, fulfilled or rejected work."],
    ["Which method handles a fulfilled Promise?",["catch()","then()","finally()","await()"],1,"then handles a fulfilled promise."],
    ["Which method handles a rejected Promise?",["then()","catch()","map()","push()"],1,"catch handles promise rejection."],
    ["What does async make a function return?",["A Promise","An array","A string always","Nothing"],0,"An async function always returns a Promise."],
    ["What does await do?",["Waits for a Promise to settle inside an async function","Stops browser forever","Creates a Promise","Repeats a loop"],0,"await pauses that async function until the promise settles."],
    ["What is the event loop responsible for?",["Coordinating queued callbacks and execution","Styling pages","Creating HTML","Saving files"],0,"The event loop coordinates asynchronous callbacks."],
    ["What does finally() do?",["Runs after settlement whether fulfilled or rejected","Runs only on success","Deletes promise","Retries automatically"],0,"finally runs after the promise settles."],
    ["How do you handle errors with async/await?",["try/catch","if/else only","for loop","CSS"],0,"try/catch handles rejected awaited promises."],
    ["What is Promise.all used for?",["Waits for multiple promises and rejects if one rejects","Runs one promise only","Creates callbacks","Cancels all requests"],0,"Promise.all fulfills when all inputs fulfill, and rejects if one rejects."]
  ]},
  {id:"api",name:"REST APIs & Fetch",icon:"🔌",level:"Intermediate",desc:"Connect frontend apps to backend services.",detail:"Understand HTTP methods, JSON, fetch, status codes and API request/response flows.",questions:[
    ["What does API stand for?",["Application Programming Interface","Applied Program Internet","Advanced Page Integration","Application Process Input"],0,"API stands for Application Programming Interface."],
    ["Which HTTP method retrieves data?",["POST","GET","DELETE","PATCH"],1,"GET requests retrieve a representation."],
    ["Which method commonly creates a resource?",["GET","POST","HEAD","OPTIONS"],1,"POST commonly submits data to create a resource."],
    ["What does HTTP 404 mean?",["Not Found","Success","Server Error","Unauthorized"],0,"404 indicates the requested resource was not found."],
    ["What does HTTP 200 indicate?",["OK / success","Not Found","Forbidden","Timeout"],0,"200 indicates a successful request."],
    ["Which method updates part of a resource?",["PATCH","GET","HEAD","TRACE"],0,"PATCH applies partial modifications."],
    ["What does JSON stand for?",["JavaScript Object Notation","Java Source Object Network","Joined System Output Name","JavaScript Online Node"],0,"JSON is a lightweight data interchange format."],
    ["Which browser API makes HTTP requests?",["fetch()","console()","prompt()","alert()"],0,"fetch makes network requests."],
    ["What does response.json() do?",["Parses response body as JSON","Sends JSON","Deletes response","Checks CSS"],0,"It reads and parses the response body as JSON."],
    ["Does fetch reject automatically for HTTP 404?",["Yes","No, check response.ok","Only with POST","Only offline"],1,"fetch generally resolves for HTTP error statuses; check response.ok."]
  ]},
  {id:"react",name:"React Fundamentals",icon:"⚛️",level:"Intermediate",desc:"Build component-based user interfaces.",detail:"React helps create interfaces from reusable components. Learn JSX, props, state, events and rendering.",questions:[
    ["React is primarily used to build what?",["User interfaces","Databases","Operating systems","Networks"],0,"React is a library for building user interfaces."],
    ["What is JSX?",["A syntax extension for JavaScript","A database","A CSS framework","A browser"],0,"JSX lets you write markup-like syntax in JavaScript."],
    ["What is a React component?",["Reusable UI building block","Database table","CSS variable","HTTP request"],0,"Components are reusable pieces of UI."],
    ["How are props used?",["Pass data to components","Store global CSS","Make API calls only","Create routes"],0,"Props pass information from parent to child."],
    ["Which hook manages component state?",["useEffect","useState","useMemo","useRef"],1,"useState adds state to a function component."],
    ["Why are keys used in lists?",["Help React identify items between renders","Style list items","Create IDs in database","Prevent all renders"],0,"Keys help React track list items."],
    ["What is conditional rendering?",["Render UI based on a condition","Render only CSS","Create API","Change URL"],0,"Conditional rendering displays UI based on conditions."],
    ["What is a controlled component?",["Form element controlled by React state","A hidden component","A server component","A CSS class"],0,"A controlled input gets its value from React state."],
    ["What is lifting state up?",["Move shared state to a common parent","Move CSS to child","Delete state","Use localStorage"],0,"Shared state can be moved to the closest common ancestor."],
    ["What is the virtual DOM?",["A lightweight representation of UI","A browser extension","A database","A CSS parser"],0,"React uses a virtual representation to calculate UI updates."]
  ]},
  {id:"hooks",name:"React Hooks",icon:"🪝",level:"Advanced",desc:"Manage state and side effects in React.",detail:"Hooks let function components use React features such as state, effects, refs and memoization.",questions:[
    ["Which hook manages state?",["useEffect","useState","useMemo","useRef"],1,"useState manages component state."],
    ["Which hook synchronizes with external systems?",["useState","useEffect","useMemo","useCallback"],1,"useEffect synchronizes with external systems."],
    ["Which hook stores a mutable ref?",["useMemo","useRef","useState","useEffect"],1,"useRef stores a value that persists between renders."],
    ["Which hook memoizes a calculated value?",["useMemo","useEffect","useState","useContext"],0,"useMemo caches a calculation between renders."],
    ["Which hook memoizes a function?",["useCallback","useRef","useEffect","useReducer"],0,"useCallback caches a function definition."],
    ["When should hooks be called?",["At top level of React functions","Inside loops","Inside conditions","Anywhere"],0,"Hooks must follow the Rules of Hooks."],
    ["What does an effect cleanup function do?",["Cleans up subscriptions or resources","Deletes component","Resets browser","Changes route"],0,"Cleanup prevents stale subscriptions and resource leaks."],
    ["What does useContext help avoid?",["Prop drilling in some cases","All re-renders","All state","CSS"],0,"Context lets components read shared values without passing props at every level."],
    ["What does useReducer manage?",["State with a reducer function","CSS variables","Network only","DOM selectors"],0,"useReducer manages state transitions through a reducer."],
    ["Should useEffect be used for every calculation?",["Yes","No, derive values during render when possible","Only in loops","Only in classes"],1,"Avoid effects for values that can be calculated during rendering."]
  ]},
  {id:"router",name:"React Router",icon:"🧭",level:"Advanced",desc:"Create navigation in React applications.",detail:"Client-side routing maps URLs to UI and enables navigation without full page reloads.",questions:[
    ["What is client-side routing?",["Changing views without full page reloads","Changing CSS","Creating APIs","Database routing"],0,"Client-side routing updates the view within the app."],
    ["Which component commonly defines a route?",["Route","LinkOnly","Browser","PageTag"],0,"Route associates a path with a UI element."],
    ["What does Link do?",["Navigates between routes","Loads CSS","Creates API","Saves state"],0,"Link provides navigation without a full document reload."],
    ["What does useNavigate provide?",["Programmatic navigation","CSS styles","Form validation","State storage"],0,"useNavigate returns a function for programmatic navigation."],
    ["What is a dynamic route segment?",["A variable part of a URL","A CSS animation","A fixed image","A database"],0,"Dynamic segments capture values from the URL."],
    ["What is a nested route?",["A route rendered inside another route layout","A hidden route","A CSS route","An API request"],0,"Nested routes allow child views within parent layouts."],
    ["What is a 404 route used for?",["Unknown paths","Login only","Home page only","API caching"],0,"A catch-all route can show a not-found page."],
    ["What does Outlet render?",["Matched child route content","All components","A modal","A stylesheet"],0,"Outlet renders the matching nested route."],
    ["Why use BrowserRouter?",["Provides routing context using browser history","Creates database","Compiles JSX","Loads images"],0,"BrowserRouter uses the browser History API."],
    ["Should route navigation use plain anchors for internal SPA routes?",["Usually use router Link","Always use image","Never navigate","Use CSS only"],0,"Router Link enables client-side navigation."]
  ]},
  {id:"nextjs",name:"Next.js Fundamentals",icon:"▲",level:"Advanced",desc:"Explore a modern React framework.",detail:"Next.js adds routing, rendering options, server features and tooling around React.",questions:[
    ["Next.js is built around which library?",["Vue","React","Angular","Svelte"],1,"Next.js is a React framework."],
    ["What is App Router based on?",["File-system routing","CSS classes","Database tables","Git branches"],0,"App Router uses folders and files to define routes."],
    ["What is SSR?",["Server-Side Rendering","Style Sheet Routing","Static State Rendering","Secure Server Request"],0,"SSR renders a page on the server for a request."],
    ["What is SSG?",["Static Site Generation","Server Style Group","Secure Script Gateway","Simple State Graph"],0,"SSG generates pages at build time."],
    ["What does 'use client' indicate?",["Client Component boundary","Server-only code","CSS mode","API route"],0,"It marks a client component entry point."],
    ["What is a Server Component?",["Component rendered on the server by default in App Router","A browser plugin","A CSS module","A database"],0,"Server Components run on the server and can access server-side resources."],
    ["Where are dynamic route segments commonly named?",["[slug]","{slug}","(slug)","<slug>"],0,"Square brackets define dynamic segments."],
    ["What does next/image help with?",["Image optimization","Database access","Routing only","CSS compilation"],0,"The Image component provides image optimization features."],
    ["What does metadata configure?",["Page metadata such as title and description","Database keys","React state","Git history"],0,"Metadata configures information used in the document head."],
    ["What is a layout?",["Shared UI around route content","A CSS-only file","A database","An API key"],0,"Layouts provide shared UI across routes."]
  ]},
  {id:"accessibility",name:"Web Accessibility",icon:"♿",level:"Intermediate",desc:"Build inclusive websites for everyone.",detail:"Accessibility includes semantic HTML, keyboard support, focus management, labels and clear contrast.",questions:[
    ["What does a11y mean?",["Accessibility","Animation","API","Alignment"],0,"a11y is numeronym shorthand for accessibility."],
    ["Why use semantic HTML?",["Meaningful structure and accessibility","Only visual effects","Faster internet","Database security"],0,"Semantic elements communicate purpose to browsers and assistive technology."],
    ["What does alt text do?",["Describes meaningful images","Changes image size","Adds animation","Loads image"],0,"Alt text provides a text alternative for images."],
    ["Can all functionality be keyboard accessible?",["Yes, it should be","No","Only forms","Only links"],0,"Keyboard access is essential for many users."],
    ["What does ARIA provide?",["Accessibility semantics when needed","CSS animation","Routing","Database queries"],0,"ARIA adds accessibility information where native semantics are insufficient."],
    ["Why associate labels with inputs?",["Help identify form controls","Change color","Make inputs larger","Submit automatically"],0,"Labels communicate the purpose of form controls."],
    ["What is focus visible?",["Visible keyboard focus indicator","A hidden element","A page animation","An image effect"],0,"Focus indicators show which control currently has keyboard focus."],
    ["What is a good contrast ratio for normal text under WCAG AA?",["4.5:1","1:1","2:1","3:1"],0,"WCAG AA generally requires 4.5:1 for normal text."],
    ["Should heading levels be used logically?",["Yes","No","Only for styling","Only in footer"],0,"Logical heading order helps users navigate content."],
    ["What does reduced motion preference support?",["People sensitive to motion","Only faster CPU","Image compression","Search indexing"],0,"It allows interfaces to limit nonessential motion."]
  ]},
  {id:"performance",name:"Web Performance",icon:"🚀",level:"Advanced",desc:"Make websites load faster and feel smoother.",detail:"Improve performance with image optimization, code splitting, caching, lazy loading and Core Web Vitals.",questions:[
    ["What is lazy loading?",["Load resources when needed","Load everything at once","Delete unused files","Compress HTML only"],0,"Lazy loading defers offscreen resources until needed."],
    ["What does code splitting do?",["Breaks code into smaller bundles","Combines all CSS","Deletes JavaScript","Changes routing"],0,"Code splitting loads only the code needed for a given part of the app."],
    ["What is LCP?",["Largest Contentful Paint","Last Code Process","Layout Color Property","Local Cache Protocol"],0,"LCP measures when the largest content element becomes visible."],
    ["What is CLS?",["Cumulative Layout Shift","Cached Loading Speed","Code Layout System","Content Link State"],0,"CLS measures unexpected visual layout shifts."],
    ["What is INP?",["Interaction to Next Paint","Internet Network Protocol","Image Navigation Process","Internal Node Package"],0,"INP measures responsiveness to user interactions."],
    ["Why optimize images?",["They often contribute heavily to page weight","They replace JavaScript","They remove CSS","They change URLs"],0,"Large images can significantly slow page loading."],
    ["What is browser caching?",["Storing resources for reuse","Deleting all data","Compiling HTML","Rendering CSS"],0,"Caching avoids repeatedly downloading unchanged resources."],
    ["What is minification?",["Removing unnecessary characters from code","Adding comments","Expanding files","Changing colors"],0,"Minification reduces file size by removing unnecessary characters."],
    ["What is tree shaking?",["Removing unused code from bundles","Creating DOM tree","Compressing images","Caching fonts"],0,"Tree shaking eliminates unused exports from bundles."],
    ["What does defer do on a script?",["Fetches in parallel and executes after parsing","Blocks parsing immediately","Deletes script","Runs before HTML"],0,"defer scripts execute after HTML parsing, in document order."]
  ]}
];
const interviewQuestions = [
  ["What is the difference between HTML and HTML5?","HTML5 is the modern HTML standard. It introduced semantic elements, native audio and video, improved forms, and browser APIs."],
  ["Explain the CSS box model.","Every element is represented by content, padding, border and margin. With box-sizing:border-box, declared width includes content, padding and border."],
  ["What is the difference between Flexbox and Grid?","Flexbox is primarily one-dimensional, arranging items in a row or column. Grid is two-dimensional, managing rows and columns together."],
  ["What is the difference between let, const and var?","var is function-scoped and can be redeclared. let is block-scoped and can be reassigned. const is block-scoped and cannot be reassigned."],
  ["What is hoisting in JavaScript?","Hoisting describes how declarations are processed before execution. Function declarations can be called before their definition; let and const remain in the temporal dead zone until initialized."],
  ["What is the difference between == and ===?","== allows type coercion before comparison. === compares both type and value without coercion."],
  ["What is event bubbling?","An event triggered on a nested element can propagate upward through its ancestors. Event delegation uses this behavior."],
  ["What is a closure?","A closure is a function bundled with references to its surrounding lexical environment, allowing it to access outer variables."],
  ["What is the difference between null and undefined?","undefined commonly means a value has not been assigned. null is an intentional absence of a value."],
  ["What is the Virtual DOM?","It is a lightweight representation of the UI. React uses it to calculate and apply updates to the actual DOM."],
  ["What is the difference between props and state?","Props are inputs passed from a parent component. State is data managed by a component that can change over time."],
  ["What is useEffect used for?","useEffect synchronizes a component with external systems such as subscriptions, timers or network connections. It should not replace ordinary calculations."],
  ["What is controlled input in React?","A controlled input gets its value from React state and updates that state through an event handler."],
  ["What is prop drilling?","Prop drilling means passing data through several component layers to reach a deeply nested component. Context or composition can sometimes help."],
  ["What is CORS?","Cross-Origin Resource Sharing is a browser security mechanism that allows servers to specify which origins may access their resources."],
  ["What is the difference between localStorage and sessionStorage?","localStorage persists until cleared. sessionStorage is scoped to a browser tab session and is cleared when that session ends."],
  ["What is responsive web design?","It is an approach that adapts layouts to different viewports using flexible layouts, media queries and responsive assets."],
  ["What is debouncing?","Debouncing delays a function until a period of inactivity has passed. It is useful for search input and resize handlers."],
  ["What is the difference between synchronous and asynchronous code?","Synchronous code runs in sequence and can block subsequent work. Asynchronous operations allow other work to proceed while waiting."],
  ["What is accessibility in frontend development?","Accessibility means making websites usable by people with different abilities through semantic structure, keyboard access, labels, focus management and sufficient contrast."]
];

const roadmap = [
  ["01","HTML fundamentals","Learn document structure, semantic tags, links, images, forms and accessible markup.","1 week"],
  ["02","CSS foundations","Practice selectors, box model, typography, colors, positioning and units.","1–2 weeks"],
  ["03","Layouts & responsive design","Master Flexbox, Grid, media queries and mobile-first layouts.","1 week"],
  ["04","JavaScript fundamentals","Understand variables, data types, conditions, loops, functions and arrays.","2–3 weeks"],
  ["05","DOM & browser APIs","Build interactive pages with events, forms, DOM updates and browser storage.","1–2 weeks"],
  ["06","Async JavaScript & APIs","Practice promises, async/await, fetch, JSON and error handling.","1 week"],
  ["07","Git & developer tools","Learn Git, GitHub, npm, browser DevTools and debugging.","1 week"],
  ["08","React fundamentals","Build components, props, state, lists, forms and reusable UI.","2–3 weeks"],
  ["09","React ecosystem","Learn hooks, routing, API integration, forms and state patterns.","2 weeks"],
  ["10","Projects & portfolio","Build and deploy responsive projects, document your work and prepare for interviews.","Ongoing"]
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function readNumber(key) {
  try {
    return Number(localStorage.getItem(key) || 0);
  } catch {
    return 0;
  }
}

function readCompleted() {
  try {
    const value = JSON.parse(localStorage.getItem("fiq_completed") || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

const state = {
  xp: readNumber("fiq_xp"),
  quizzes: readNumber("fiq_quizzes"),
  completed: readCompleted(),
  bestGame: readNumber("fiq_best_game"),
  quizTopic: null,
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  gameIndex: 0,
  gameScore: 0,
  gameAnswered: false
};

function saveState() {
  try {
    localStorage.setItem("fiq_xp", state.xp);
    localStorage.setItem("fiq_quizzes", state.quizzes);
    localStorage.setItem("fiq_completed", JSON.stringify(state.completed));
    localStorage.setItem("fiq_best_game", state.bestGame);
  } catch (error) {
    console.warn("Progress could not be saved in this browser.", error);
  }
}

function addXP(points) {
  state.xp += points;
  saveState();
  updateStats();
}

function updateStats() {
  const percent = Math.round(
    (state.completed.length / topics.length) * 100
  );

  $("#top-xp").textContent = `${state.xp} XP`;
  $("#stat-xp").textContent = state.xp;
  $("#stat-quizzes").textContent = state.quizzes;
  $("#stat-topics").textContent = `${state.completed.length}/${topics.length}`;
  $("#stat-game").textContent = state.bestGame;
  $("#game-best").textContent = state.bestGame;
  $("#progress-percent").textContent = `${percent}%`;
  $("#progress-fill").style.width = `${percent}%`;
  $("#progress-count").textContent =
    `${state.completed.length} / ${topics.length} topics`;

  $("#progress-caption").textContent = percent
    ? `${percent}% of your learning modules completed. Keep going!`
    : "Start your first topic to begin tracking your progress.";
}

function showView(name) {
  const titles = {
    dashboard: "Dashboard",
    topics: "Learn topics",
    quiz: "Quiz arena",
    game: "Bug hunt game",
    interview: "Interview prep",
    roadmap: "Learning roadmap"
  };

  $$(".view").forEach(view => {
    view.classList.toggle("active", view.id === `view-${name}`);
  });

  $$(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.view === name);
  });

  $("#page-title").textContent = titles[name] || "Dashboard";
  $("#sidebar").classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (name === "dashboard") renderDashboard();
  if (name === "topics") renderTopics();
  if (name === "quiz") renderQuizSelection();
  if (name === "game") updateStats();
  if (name === "interview") renderInterview();
  if (name === "roadmap") renderRoadmap();
}

function topicCard(topic) {
  const done = state.completed.includes(topic.id);

  return `
    <article class="topic-card">
      <div class="topic-card-top">
        <span class="topic-emoji">${topic.icon}</span>
        <span class="topic-level">${topic.level}</span>
      </div>
      <h3>${topic.name}</h3>
      <p>${topic.desc}</p>
      <div class="topic-card-bottom">
        <span>${done ? "✓ Completed" : "10 quiz questions"}</span>
        <button data-topic="${topic.id}">
          ${done ? "Practice again" : "Explore →"}
        </button>
      </div>
    </article>
  `;
}

function renderDashboard() {
  updateStats();

  $("#dashboard-topics").innerHTML = topics
    .slice(0, 6)
    .map(topicCard)
    .join("");
}

function renderTopics() {
  const query = ($("#topic-search").value || "").toLowerCase();

  const filtered = topics.filter(topic =>
    `${topic.name} ${topic.desc} ${topic.level}`
      .toLowerCase()
      .includes(query)
  );

  $("#all-topics").innerHTML = filtered.length
    ? filtered.map(topicCard).join("")
    : `<div class="empty-state">No topics found. Try another search.</div>`;
}

function renderQuizSelection() {
  $("#quiz-selection").classList.remove("hidden");
  $("#quiz-play").classList.add("hidden");
  $("#quiz-result").classList.add("hidden");

  $("#quiz-selection").innerHTML = topics.map(topic => `
    <button class="quiz-choice" data-quiz-topic="${topic.id}">
      <span>
        <strong>${topic.icon} ${topic.name}</strong>
        <small>${topic.level} · 10 questions · Earn up to 100 XP</small>
      </span>
      <span>→</span>
    </button>
  `).join("");
}

function startQuiz(id) {
  state.quizTopic = topics.find(topic => topic.id === id);

  if (!state.quizTopic) return;

  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;

  $("#quiz-selection").classList.add("hidden");
  $("#quiz-result").classList.add("hidden");
  $("#quiz-play").classList.remove("hidden");

  renderQuestion();
}

function renderQuestion() {
  const question = state.quizTopic.questions[state.quizIndex];

  $("#quiz-play").innerHTML = `
    <div class="quiz-meta">
      <span>${state.quizTopic.icon} ${state.quizTopic.name}</span>
      <span>Question ${state.quizIndex + 1} / ${state.quizTopic.questions.length}</span>
    </div>

    <div class="progress-track">
      <div class="progress-fill"
        style="width:${(state.quizIndex / state.quizTopic.questions.length) * 100}%">
      </div>
    </div>

    <h2 class="quiz-question">${question[0]}</h2>

    <div class="answer-list">
      ${question[1].map((option, index) => `
        <button class="answer-option" data-answer="${index}">
          <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
          ${option.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
        </button>
      `).join("")}
    </div>

    <div id="quiz-feedback"></div>

    <div class="quiz-controls">
      <button class="secondary-btn" data-action="quiz-back">← Topics</button>
      <button class="primary-btn" id="quiz-next" disabled>
        ${state.quizIndex === 9 ? "Finish quiz" : "Next question →"}
      </button>
    </div>
  `;
}

function answerQuestion(index) {
  if (state.quizAnswered) return;

  state.quizAnswered = true;

  const question = state.quizTopic.questions[state.quizIndex];
  const buttons = $$("#quiz-play .answer-option");

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === question[2]) {
      button.classList.add("correct");
    }

    if (i === index && i !== question[2]) {
      button.classList.add("wrong");
    }
  });

  if (index === question[2]) {
    state.quizScore++;
  }

  const message = index === question[2]
    ? "✓ Correct!"
    : `Not quite — the correct answer is ${question[1][question[2]]}.`;

  $("#quiz-feedback").innerHTML = `
    <div class="quiz-feedback">${message} ${question[3]}</div>
  `;

  $("#quiz-next").disabled = false;
}

function nextQuestion() {
  if (!state.quizAnswered) return;

  if (state.quizIndex < state.quizTopic.questions.length - 1) {
    state.quizIndex++;
    state.quizAnswered = false;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const earned = state.quizScore * 10;

  state.quizzes++;

  if (!state.completed.includes(state.quizTopic.id)) {
    state.completed.push(state.quizTopic.id);
  }

  addXP(earned);

  $("#quiz-play").classList.add("hidden");
  $("#quiz-result").classList.remove("hidden");

  $("#quiz-result").innerHTML = `
    <div class="result-emoji">
      ${state.quizScore >= 8 ? "🏆" : state.quizScore >= 5 ? "🎉" : "💪"}
    </div>

    <h2>
      ${state.quizScore >= 8
        ? "Excellent work!"
        : state.quizScore >= 5
          ? "Nice progress!"
          : "Keep practicing!"}
    </h2>

    <p>You completed ${state.quizTopic.name}.</p>

    <div class="result-score">${state.quizScore}/10</div>

    <p>You earned <strong>${earned} XP</strong></p>

    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:24px">
      <button class="primary-btn" data-action="quiz-retry">Try again</button>
      <button class="secondary-btn" data-action="quiz-home">Choose another topic</button>
    </div>
  `;

  updateStats();
}
/* =========================
   BUG HUNT MINI GAME
========================= */

const challenges = [
  {
    title: "Find the JavaScript bug",
    code: `let score = 10;
if (score = 10) {
  console.log('Perfect!');
}`,
    options: [
      "Use === instead of =",
      "Change let to const",
      "Remove the if statement",
      "Use console.print()"
    ],
    answer: 0,
    why: "A single = assigns a value. Use === to compare values without type coercion."
  },
  {
    title: "Fix the array method",
    code: `const fruits = ['apple', 'mango'];
fruits.push['orange'];
console.log(fruits);`,
    options: [
      "Use fruits.add('orange')",
      "Use fruits.push('orange')",
      "Use fruits.append('orange')",
      "Use fruits.insert('orange')"
    ],
    answer: 1,
    why: "push is a method, so it must be called with parentheses."
  },
  {
    title: "Spot the CSS issue",
    code: `.card {
  display: flex;
  justify-content: center;
  align-item: center;
}`,
    options: [
      "display should be grid",
      "Use align-items instead of align-item",
      "Remove justify-content",
      "Use position:center"
    ],
    answer: 1,
    why: "The correct Flexbox property is align-items, with an s."
  },
  {
    title: "Repair the function",
    code: `function add(a, b) {
  a + b;
}
console.log(add(2, 3));`,
    options: [
      "Add return before a + b",
      "Change function to const",
      "Remove the parameters",
      "Use print(a + b)"
    ],
    answer: 0,
    why: "Without return, the function does not send the calculated result back."
  },
  {
    title: "Fix the HTML structure",
    code: `<ul>
  <li>HTML</li>
  <li>CSS</li>
  <div>JavaScript</div>
</ul>`,
    options: [
      "Use <p> for the list",
      "Use <li> for JavaScript too",
      "Replace ul with div",
      "Remove the first li"
    ],
    answer: 1,
    why: "A list should contain list items. Wrap JavaScript in an li element."
  }
];

function startGame() {
  state.gameIndex = 0;
  state.gameScore = 0;
  state.gameAnswered = false;

  $("#game-score").textContent = "0";
  $("#game-xp").textContent = "+0 XP";

  renderGameChallenge();
}

function renderGameChallenge() {
  const challenge = challenges[state.gameIndex];

  $("#game-round").textContent =
    `ROUND ${state.gameIndex + 1} / ${challenges.length}`;

  $("#game-progress-fill").style.width =
    `${(state.gameIndex / challenges.length) * 100}%`;

  $("#game-content").innerHTML = `
    <span class="section-kicker">CHALLENGE ${state.gameIndex + 1}</span>

    <h2 style="margin-top:9px">${challenge.title}</h2>

    <pre class="game-code">${challenge.code
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")}</pre>

    <p>Which change fixes the problem?</p>

    <div class="game-options">
      ${challenge.options.map((option, index) => `
        <button class="game-option" data-game-answer="${index}">
          ${String.fromCharCode(65 + index)}. ${option
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")}
        </button>
      `).join("")}
    </div>

    <div id="game-feedback"></div>

    <button id="game-next" class="primary-btn" disabled>
      ${state.gameIndex === challenges.length - 1
        ? "See results"
        : "Next challenge →"}
    </button>
  `;
}

function answerGame(index) {
  if (state.gameAnswered) return;

  state.gameAnswered = true;

  const challenge = challenges[state.gameIndex];

  $$("#game-content .game-option").forEach((button, i) => {
    button.disabled = true;

    if (i === challenge.answer) {
      button.classList.add("correct");
    }

    if (i === index && i !== challenge.answer) {
      button.classList.add("wrong");
    }
  });

  if (index === challenge.answer) {
    state.gameScore++;
  }

  $("#game-score").textContent = state.gameScore;
  $("#game-xp").textContent = `+${state.gameScore * 20} XP`;

  $("#game-progress-fill").style.width =
    `${((state.gameIndex + 1) / challenges.length) * 100}%`;

  $("#game-feedback").innerHTML = `
    <div class="game-feedback">
      ${index === challenge.answer ? "✓ Correct!" : "✗ Not quite."}
      ${challenge.why}
    </div>
  `;

  $("#game-next").disabled = false;
}

function nextGame() {
  if (!state.gameAnswered) return;

  if (state.gameIndex < challenges.length - 1) {
    state.gameIndex++;
    state.gameAnswered = false;
    renderGameChallenge();
  } else {
    finishGame();
  }
}

function finishGame() {
  const points = state.gameScore * 20;

  if (state.gameScore > state.bestGame) {
    state.bestGame = state.gameScore;
  }

  addXP(points);
  saveState();
  updateStats();

  $("#game-progress-fill").style.width = "100%";

  $("#game-content").innerHTML = `
    <div class="game-start-icon">🏆</div>

    <h2>
      ${state.gameScore === 5
        ? "Bug Hunt Champion!"
        : "Hunt complete!"}
    </h2>

    <p>
      You solved ${state.gameScore} out of 5 challenges
      and earned ${points} XP.
    </p>

    <div class="result-score">${state.gameScore}/5</div>

    <button class="primary-btn" id="game-restart">
      Play again ↻
    </button>
  `;

  $("#game-round").textContent = "COMPLETED";
}

/* =========================
   INTERVIEW PREPARATION
========================= */

function renderInterview() {
  const query = ($("#interview-search").value || "").toLowerCase();

  const filtered = interviewQuestions.filter(question =>
    question[0].toLowerCase().includes(query) ||
    question[1].toLowerCase().includes(query)
  );

  $("#interview-list").innerHTML = filtered.length
    ? filtered.map((question, index) => `
        <article class="interview-item">
          <div class="interview-question">
            <span>${index + 1}. ${question[0]}</span>
            <button aria-label="Show answer">+</button>
          </div>

          <div class="interview-answer">
            ${question[1]}
          </div>
        </article>
      `).join("")
    : `<div class="empty-state">No matching questions found.</div>`;
}

/* =========================
   LEARNING ROADMAP
========================= */

function renderRoadmap() {
  $("#roadmap-list").innerHTML = roadmap.map(step => `
    <article class="roadmap-step">
      <div class="roadmap-number">${step[0]}</div>

      <div class="roadmap-content">
        <h3>${step[1]}</h3>
        <p>${step[2]}</p>
        <span>◷ ${step[3]}</span>
      </div>
    </article>
  `).join("");
}

/* =========================
   EVENT HANDLING
========================= */

document.addEventListener("click", event => {

  // Navigation
  const viewButton = event.target.closest("[data-view]");

  if (viewButton) {
    showView(viewButton.dataset.view);
    return;
  }

  // Topic cards
  const topicButton = event.target.closest("[data-topic]");

  if (topicButton) {
    showView("quiz");
    startQuiz(topicButton.dataset.topic);
    return;
  }

  // Quiz topic selection
  const quizTopicButton = event.target.closest("[data-quiz-topic]");

  if (quizTopicButton) {
    startQuiz(quizTopicButton.dataset.quizTopic);
    return;
  }

  // Quiz answer
  const answerButton = event.target.closest("[data-answer]");

  if (answerButton) {
    answerQuestion(Number(answerButton.dataset.answer));
    return;
  }

  // Game answer
  const gameAnswerButton = event.target.closest("[data-game-answer]");

  if (gameAnswerButton) {
    answerGame(Number(gameAnswerButton.dataset.gameAnswer));
    return;
  }

  // General actions
  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const action = actionButton.dataset.action;

    if (action === "continue") {
      showView("topics");
    }

    if (action === "quiz-back" || action === "quiz-home") {
      renderQuizSelection();
    }

    if (action === "quiz-retry" && state.quizTopic) {
      startQuiz(state.quizTopic.id);
    }

    return;
  }

  // Quiz next button
  if (event.target.closest("#quiz-next")) {
    nextQuestion();
    return;
  }

  // Game buttons
  if (event.target.closest("#game-start")) {
    startGame();
    return;
  }

  if (event.target.closest("#game-restart")) {
    startGame();
    return;
  }

  if (event.target.closest("#game-next")) {
    nextGame();
    return;
  }

  // Interview accordion
  const interviewToggle = event.target.closest(".interview-question");

  if (interviewToggle) {
    interviewToggle.closest(".interview-item").classList.toggle("open");
  }
});

/* =========================
   START LEARNING
========================= */

$("#start-learning").addEventListener("click", () => {
  $("#welcome").classList.add("hidden");
  $("#app").classList.remove("hidden");

  showView("dashboard");
});

/* =========================
   MOBILE MENU
========================= */

$("#menu-toggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

/* =========================
   SEARCH
========================= */

$("#topic-search").addEventListener("input", renderTopics);

$("#interview-search").addEventListener("input", renderInterview);

/* =========================
   INITIALIZE APP
========================= */

updateStats();
renderDashboard();