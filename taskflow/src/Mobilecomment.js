let Comment=document.querySelector(".comment") ;
let close =Comment.querySelector(".open") ;
let sidebar=Comment.querySelector(".comment") ;
close.addEventListener('click',function(){
    sidebar.classList.toggle("closed");
});