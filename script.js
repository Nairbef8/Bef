
function typeText(id,text,speed=110,callback){
  const el=document.getElementById(id);
  el.innerHTML="";
  el.classList.add("typing");
  let i=0;
  function typing(){
    if(i<text.length){
      el.innerHTML+=text[i]=="\n"?"<br>":text[i];
      i++;
      setTimeout(typing,speed);
    }else{
      el.classList.remove("typing");
      setTimeout(()=>{ if(callback) callback(); },1800);
    }
  }
  typing();
}

window.onload=function(){
  typeText("introTitle","Danisya 💕",120,()=>{
    typeText("introText",
    "Selamat Hari Valentine Sayangg 💌🌹\nUntuk wanita terindah di hatiku 💖✨",
    110,
    ()=>{
      setTimeout(()=>{
        document.getElementById("introBtn").classList.add("showBtn");
      },1500);
    });
  });
};

function startStory(){
  document.getElementById("bgMusic").play();
  nextPage(2);
  setTimeout(animatePage2,1200);
}

function animatePage2(){
  typeText("p2Title","Untuk Danisya 💖",115,()=>{
    typeText("p2Text",
    "Kehadiranmu adalah anugerah terindah untukku✨\nSenyummu menenangkan jiwaku 💞\nAku mencintaimu dengan tulus dalam hatiku 💘",
    110,
    ()=>{
      setTimeout(()=>{
        document.getElementById("img2").classList.add("show");
        setTimeout(()=>{
          document.getElementById("btn2").classList.add("showBtn");
        },3500);
      },1200);
    });
  });
}

function animatePage3(){
  typeText("p3Title","Puisi Untuk Danisya 💌🌹",115,()=>{
    typeText("p3Text",
    "Danisya...\nKau adalah senja yang tak pernah gagal membuatku rindu 🌅\nKau adalah pagi yang selalu ingin kusambut ☀️\nDalam namamu, aku menemukan tenang 💖\n\nHatiku telah memilihmu,\ndan akan terus memilihmu setiap hari 💘✨",
    110,
    ()=>{
      setTimeout(()=>{
        document.getElementById("img3").classList.add("show");
        setTimeout(()=>{
          document.getElementById("btn3").classList.add("showBtn");
        },3500);
      },1200);
    });
  });
}

function animatePage4(){
  typeText("p4Title","Pesan Dari Kesayanganmu 💖💖",120,()=>{
    typeText("p4Text",
    "Danisya sayang 💖,\nSetiap detik bersamamu membuatku bersyukur 💞\nKau adalah senja dan pagi yang selalu ingin aku sambut 🌅☀️\nTerima kasih telah menjadi milikku 💘✨",
    110,()=>{
      typeText("p4Extra",
      "Hadiah ini dari Pria Kesayanganmu Febrian 💪😎💖\n\nMaaf ya sayang aku cuma bisa bikin ini buat kamuu, I LOVEE YOU SAYANGG 💕",
      110,
      ()=>{
        setTimeout(()=>{
          document.getElementById("img4").classList.add("show");
          setTimeout(()=>{
            document.getElementById("btn4").classList.add("showBtn");
          },3500);
        },1200);
      });
    });
  });
}

function nextPage(n){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById("page"+n).classList.add("active");
  document.body.className="bg"+n;
  window.scrollTo(0,0);
  if(n===3) setTimeout(animatePage3,1200);
  if(n===4) setTimeout(animatePage4,1200);
}

document.addEventListener("DOMContentLoaded", function() {
  const noBtn=document.getElementById("noBtn");
  if(noBtn){
    noBtn.addEventListener("mouseover",()=>{
      noBtn.style.left=Math.random()*400+"px";
      noBtn.style.top=Math.random()*150+"px";
    });
  }
});
