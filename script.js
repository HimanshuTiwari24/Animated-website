 var crsr=document.querySelector(".cursor")
 var crsr2=document.querySelector(".cursor-blur")
 document.addEventListener("mousemove",function(e){
crsr.style.left=e.x+30+"px";
crsr.style.top=e.y+"px";

 })
 document.addEventListener("mousemove",function(e){
    crsr2.style.left=e.x-100+"px";
    crsr2.style.top=e.y-100+"px";
     })

     var h4all=document.querySelectorAll(".nav h4");
     h4all.forEach(function(elem){
        elem.addEventListener("mouseenter",function(){
            crsr.style.scale=2;
            crsr.style.border="0.2px solid #fff";
            crsr.style.backgroundColor="transparent"
        })
        elem.addEventListener("mouseleave",function(){
            crsr.style.scale=1;
            crsr.style.border="0px solid #95C11E";
            crsr.style.backgroundColor="#95C11E";
        })
     })

 gsap.to(".nav",{
    backgroundColor:"black",
    duration:0.5,
    height:"110px",
    scrollTrigger:{
        trigger:".nav",
        scroller:"body",
        start:"top -10%",
        end:"top -11%",
        scrub:1
    }
})
gsap.to(".main",{
    backgroundColor:"black",
    scrollTrigger:{
        trigger:".main",
        scroller:"body",
        start:"top -25%",
        end:"top -95%",
        scrub:2
    }
})

gsap.from(".about-us img,.about-in",{
    y:50,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".about-us",
        scroller:"body",
        start:"top 60%",
        end:"top 55%",
        scrub:2 

    }
})

gsap.from(".cards",{
   scale:0.8,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".cards",
        scroller:"body",
        start:"top 70%",
        end:"top 65%",
        scrub:2 

    }
})
gsap.from(".page4 h1",{
    y:50,
     scrollTrigger:{
         trigger:".page4 h1",
         scroller:"body",
         start:"top 75%",
         end:"top 70%",
         scrub:2.2
 
     }
 })