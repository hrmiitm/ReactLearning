// // 1. Create a html element with js and attached to html
// const element1 = document.createElement("h1")
// element1.textContent = "Hi HRM"
// element1.className = 'element'
// element1.id = 'first'
// element1.style.fontSize = "30px";
// element1.style.backgroundColor = "orange";
// element1.style.color = "blue";

// const root = document.getElementById('root')
// root.append(element1)



// // 2. Write a reusebale function that can create html elemnent and attach to html

// function createElement(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children

//     for(const key in attributes){
//         if (key==='style') continue;
//         element[key] = attributes[key];
//     }
//     Object.assign(element.style, attributes.style);

//     return element
// }

// const element1 = createElement(
//     "h1",
//     {className: 'element', id: 'first', style: {fontSize: "30px", backgroundColor:"orange"}},
//     "Hi HRM",
// )
// const element2 = createElement(
//     "h1",
//     {className: 'element', id: 'first', style: {fontSize: "30px", backgroundColor:"blue"}},
//     "Hritik",
// )
// const root = document.getElementById('root')
// root.append(element1)
// root.append(element2)



// // 3. Wrap the created function into a object named React, and wrap append logic to ReactDOM object
// const React = {
//     createElement: function createElement(tag, attributes, children){
//     const element = document.createElement(tag);
//     element.textContent = children

//     for(const key in attributes){
//         if (key==='style') continue;
//         element[key] = attributes[key];
//     }
//     Object.assign(element.style, attributes.style);

//     return element}

// }

// const ReactDOM = {
//     render: function (child, parent){parent.append(child)}
// }

// const element1 = React.createElement(
//     "h1",
//     {className: 'element', id: 'first', style: {fontSize: "30px", backgroundColor:"orange"}},
//     "Hi HRM",
// )
// const element2 = React.createElement(
//     "h1",
//     {className: 'element', id: 'first', style: {fontSize: "30px", backgroundColor:"blue"}},
//     "Hritik",
// )
// const root = document.getElementById('root')
// ReactDOM.render(element1, root)
// ReactDOM.render(element2, root) //  actual react replaces, insist of append



// 4. Use REACT CDN
const element1 = React.createElement(
    "h1",
    {className: 'element', id: 'first', style: {fontSize: "30px", backgroundColor:"orange"}},
    "Hi HRM",
); // returns a js Object (that describe how a object should look like)
const element2 = React.createElement(
    "h1",
    {className: 'element', id: 'first', style: {fontSize: "30px", backgroundColor:"blue"}},
    "Hritik",
);

const root = document.getElementById('root');
// React Dom job is to covert reactUiJsObject into html dom 
ReactDOM.render(element1, root);
ReactDOM.render(element2, root); // actual react replaces insist of append

// React ---> (Web, ReactDOM), (ReactNative), (react-pdf)