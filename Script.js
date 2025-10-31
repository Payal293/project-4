/* 1) Select a heading by ID and change its color.
 Use getElementById and .style.color.*/
 const heading = document.createElement("h1");
 heading.innerText ="My name is very sweet for me.";
 heading.id ="Self";
 heading.className="peragraph";
 document.body.appendChild(heading);

 const saheading =document.getElementById("Self");
 heading.style.color ="blue";

 /*2) Select all paragraphs and make them italic.
 Use getElementsByTagName and loop.
*/
 const pera=document.createElement("p");
 pera.textContent="I love my everything."
 pera.className="peragraph";
 
 const peras=document.createElement("p");
 peras.textContent="Yes I am self lover";
 peras.className="peragraph";

document.body.appendChild(pera);
document.body.appendChild(peras);
 
 const peragaraphs=document.getElementsByTagName("p");
 for (let i=0; i<peragaraphs.length;i++){
    peragaraphs[i].style.fontStyle="italic";
    peragaraphs[i].style.color="purple";
 }

/*3)Select all elements with class .highlight and add underline.
 Use getElementsByClassName and .style.textDecoration.*/  
const peragraphe=document.getElementsByClassName("peragraph");

for (let i=0; i<peragraphe.length;i++){
    peragraphe[i].style.textDecoration="underline";
}
/*4) Use querySelector to select the first button and change its text.*/ 
const button=document.createElement("button");
button.textContent="Click here";
 document.body.appendChild(button);
 const styles=document.querySelector("button");
 styles.innerText="Welcome Here";

 /*5)Use querySelectorAll to select all <li> elements and log their text*/
 const ul=document.createElement("ul");
 const list=document.createElement("li");
 list.textContent="item 1";
 ul.appendChild(list);
document.body.appendChild(ul);

const lists=document.createElement("li");
lists.textContent="item 2";
ul.appendChild(lists);
document.body.appendChild(ul);

const alllist=document.querySelectorAll("li");
alllist.forEach(function(li) {
console.log(li.textContent)
});
/*6) Select a nested <span> inside a <div class="box"> and change its text.*/
const div=document.createElement("div");
div.className="box";
document.body.appendChild(div);
 const span = document.createElement("span");
 span.className="text";
 span.textContent="Hi! how are you";
 div.appendChild(span);

 const all=document.querySelector(".box span");
 all.textContent="No I am not there";

 /*7) Change the inner text of a paragraph using textContent.*/
 const p=document.createElement("p");
 p.textContent="We love, We do, We don't , We don't";
document.body.appendChild(p);
p.innerText="We don't love we don't do";

/*8) Replace HTML inside a <div> using innerHTML*/
const change= document.createElement("div");
change.textContent="I am Very bad girl";
document.body.appendChild(change);
change.innerHTML="I am good girl";

/*9) Add a class active to an element using classList.add().*/ 
const boxs=document.createElement("div");
boxs.textContent="I have a pencile";
document.body.appendChild(boxs);
boxs.classList.add("di");

/* 10) Remove a class hidden from an element using classList.remove().*/
const h=document.createElement("h1");
h.textContent="Can't no Body hold us down. we keep rock it.";
h.className="hidden";
document.body.appendChild(h);
h.classList.remove("hidden");

//  Create heading (use h1 instead of h)
let names = document.createElement("h1");
names.textContent = "Hii! It's for toggle. I know you are all very sad for India and Pakistan. But we can pray only.";
names.style.color = "red";
names.style.fontStyle = "italic";
names.style.backgroundColor = "yellow";
document.body.appendChild(names);

let bo = document.createElement("button");
bo.textContent = "Toggle";
bo.style.color = "red";
bo.style.borderColor = "yellow";
bo.style.display = "block";
bo.style.marginTop = "10px";
document.body.appendChild(bo);

bo.addEventListener("click", function() {
 if (names.style.display ==="none"){
    names.style.display ="block";
 } else {
    names.style.display ="none";
 }
});
/*Change image src using setAttribute().*/
let img=document.createElement("img");
img.setAttribute("src","WE.webp");
img.style.width="80%";
img.style.display="block";
img.style.marginBottom="10px";
document.body.appendChild(img);

let bnt=document.createElement("button");
bnt.textContent="Hello It's Me";
bnt.style.padding="10px";
bnt.style.backgroundColor="yellow";
bnt.style.color="black";
bnt.style.border="none";
bnt.style.cursor="pointer";
bnt.style.fontSize="16px";
document.body.appendChild(bnt);

bnt.addEventListener("click",function(){
   img.setAttribute("src", "bird-2.webp");
});
/*Log the value of the href of a link using getAttribute().*/ 
let a = document.createElement("a");
a.textContent="Me an Myself Only (click here to search )";
a.href=("href","https://www.google.com");
a.style.display="block";
a.style.marginLeft="50px";
a.style.marginTop="30px";
document.body.appendChild(a);
let hrefvalue= a.getAttribute("href");
console.log(hrefvalue);



