// gsap.to('.box',{
//     x:500,
//     duration:2,
//     delay:1
// })

// console.log(ReactDOM);
// var h1=React.createElement('h1',null,'i am react')
// var h2=React.createElement('h2',null,'i am react')
// var div = React.createElement('div',{id : 'root',className :'container'},[h1,h2])
// var container=document.querySelector('#root')
// var root=ReactDOM.createRoot(container)
// root.render(div)
// // root.render(h2)
// import box from './script.js'
// import circle from './app1.js'
// function h1(){
//     return React.createElement('h1',null,'i am H1')
// }
// var root=ReactDOM.createRoot(document.querySelector('#root'))
// root.render(h1())
// root.render([box(),circle()])

var fun1= function navbar(){
    return React.createElement('div',{className:'navbar'},[
    React.createElement('h5',null,'aboutMe'),
    React.createElement('h5',null,'Portfolio'),
    React.createElement('h5',null,'Services'),
    React.createElement('h5',null,'Contact')
])
}
var fun2= function mid1(){
    return React.createElement('div',{className:'mid1'},[
    React.createElement('h3',null,'+200'),
    React.createElement('h3',null,'+50'),
    
    
])
}
var fun3= function mid2(){
    return React.createElement('div',{className:'mid2'},[
    React.createElement('p', null,'project completed'),
    React.createElement('p',null,'clients')

])
}
var fun4= function mid3(){
    return React.createElement('div',{className:'mid3'},[
    React.createElement('h1',{onMouseEnter:function(e){
        gsap.to(e.target, {
            duration: 1,
            y: -360,
            color: 'red'
        })
    }},'HELLO'),
    React.createElement('h1',{onMouseLeave:function(e){
        gsap.to(e.target, {
            duration: 1,
            y: 360,
            color: 'red'
        })
    }},'HELLO'),

    React.createElement('p',null,'----its D.nova a design Wizerd')
    
])
}
var fun5= function img(){
    return React.createElement('img',{src:'./image.png'})
}





var root1=ReactDOM.createRoot(document.querySelector('#root'))
root1.render([fun1(),fun2(),fun3(),fun4(),fun5()])
