
const movies = [
 {id:1,title:"Oppenheimer",year:2023,rating:8.3,language:"Jahon",genre:["Drama","Tarix"],poster:"/ptpr0kGAckfQkJeJZyziZSnKH5l.jpg",desc:"J. Robert Oppenheimer va atom bombasining yaratilishi ortidagi tarixiy voqealar haqida biografik drama."},
 {id:2,title:"Interstellar",year:2014,rating:8.7,language:"Jahon",genre:["Fantastika","Drama"],poster:"/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",desc:"Insoniyat kelajagini saqlab qolish uchun kosmosga yo‘l olgan tadqiqotchilar haqidagi ilmiy-fantastik hikoya."},
 {id:3,title:"Inception",year:2010,rating:8.8,language:"Jahon",genre:["Jangari","Fantastika"],poster:"/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",desc:"Tushlar ichiga kirib, inson ongidagi sirlarni o‘zgartirishga urinadigan mutaxassis haqida."},
 {id:4,title:"The Dark Knight",year:2008,rating:9.0,language:"Jahon",genre:["Jangari","Drama"],poster:"/qJ2tW6WMUDux911r6m7haRef0WH.jpg",desc:"Gotham shahrida tartib va betartiblik o‘rtasidagi keskin kurash."},
 {id:5,title:"Avengers: Infinity War",year:2018,rating:8.4,language:"Jahon",genre:["Jangari","Fantastika"],poster:"/7WsyChQLEftFiDOVTG39K2CkX3w.jpg",desc:"Qahramonlar koinot taqdirini hal qiluvchi kuchli raqibga qarshi birlashadi."},
 {id:6,title:"Spider-Man: No Way Home",year:2021,rating:8.0,language:"Jahon",genre:["Jangari","Fantastika"],poster:"/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",desc:"Piter Parker hayotidagi eng katta sinovlardan biriga duch keladi."},
 {id:7,title:"Dune: Part Two",year:2024,rating:8.5,language:"Jahon",genre:["Fantastika","Jangari"],poster:"/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",desc:"Pol Atreides cho‘l sayyorasida o‘z taqdiri va xalqining kelajagi uchun kurashadi."},
 {id:8,title:"The Shawshank Redemption",year:1994,rating:9.3,language:"Jahon",genre:["Drama"],poster:"/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",desc:"Qamoqxonada umid, do‘stlik va ozodlikka intilish haqida ta’sirli drama."},
 {id:9,title:"Coco",year:2017,rating:8.4,language:"Jahon",genre:["Komediya","Drama"],poster:"/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",desc:"Musiqani sevuvchi bola oilaviy sirlar va ajdodlar olamiga sayohat qiladi."},
 {id:10,title:"Avatar: The Way of Water",year:2022,rating:7.6,language:"Jahon",genre:["Fantastika","Sarguzasht"],poster:"/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",desc:"Pandora sayyorasidagi oila va suv dunyosining go‘zalligi haqida."},
 {id:11,title:"Top Gun: Maverick",year:2022,rating:8.2,language:"Jahon",genre:["Jangari","Drama"],poster:"/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",desc:"Tajribali uchuvchi yosh avlodni murakkab vazifaga tayyorlaydi."},
 {id:12,title:"Joker",year:2019,rating:8.2,language:"Jahon",genre:["Drama","Triller"],poster:"/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",desc:"Jamiyat chetiga surilgan insonning ruhiy o‘zgarishi haqidagi psixologik drama."},
 {id:13,title:"The Martian",year:2015,rating:8.0,language:"Jahon",genre:["Fantastika","Komediya"],poster:"/5aGhaIHYuQbqlHWvWYqMCnj40y2.jpg",desc:"Marsda yolg‘iz qolgan astronavt omon qolish uchun aql va jasoratini ishga soladi."},
 {id:14,title:"The Godfather",year:1972,rating:9.2,language:"Jahon",genre:["Drama","Jangari"],poster:"/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",desc:"Kuchli mafiya oilasining ichki munosabatlari va hokimiyat uchun kurashi."},
 {id:15,title:"The Lion King",year:2019,rating:7.0,language:"Jahon",genre:["Drama","Sarguzasht"],poster:"/dzBtMocONXIOkoringKj0bJ9p.jpg",desc:"Simba o‘z taqdirini anglab, qirollikni qayta tiklashga intiladi."},
 {id:16,title:"Sherlock",year:2010,rating:9.1,language:"Jahon",genre:["Drama","Jangari"],type:"Serial",poster:"/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg",desc:"Mashhur detektiv zamonaviy Londonda murakkab jinoyatlarni ochadi."},
 {id:17,title:"Wednesday",year:2022,rating:8.0,language:"Jahon",genre:["Komediya","Fantastika"],type:"Serial",poster:"/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",desc:"Wednesday Addams sirli maktabdagi jumboqlarni yechishga kirishadi."},
 {id:18,title:"The Last of Us",year:2023,rating:8.6,language:"Jahon",genre:["Drama","Fantastika"],type:"Serial",poster:"/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",desc:"Xavfli dunyoda omon qolishga urinayotgan ikki insonning safari."},
 {id:19,title:"Abdullajon",year:1991,rating:8.2,language:"O‘zbek",genre:["Komediya","Fantastika"],poster:null,desc:"O‘zbek kinosining mashhur fantastik komediyasi. Poster manbasi qo‘shilmaguncha zaxira tasvir ko‘rsatiladi."},
 {id:20,title:"Shum bola",year:1977,rating:8.4,language:"O‘zbek",genre:["Komediya","Sarguzasht"],poster:null,desc:"G‘afur G‘ulom asari asosidagi sho‘x bolaning sarguzashtlari. Poster manbasi keyin qo‘shilishi mumkin."},
 {id:21,title:"Mahallada duv-duv gap",year:1960,rating:8.1,language:"O‘zbek",genre:["Komediya"],poster:null,desc:"Mahalla hayoti, qo‘shnichilik va samimiy munosabatlar haqida klassik film."},
 {id:22,title:"Kelinlar qo‘zg‘oloni",year:1984,rating:8.0,language:"O‘zbek",genre:["Komediya"],poster:null,desc:"Oila va avlodlar o‘rtasidagi munosabatlarni kulgi bilan yoritgan film."},
 {id:23,title:"Холоп",year:2019,rating:6.8,language:"Rus",genre:["Komediya"],poster:null,desc:"Erka yigit kutilmagan tajriba orqali hayotga boshqacha qarashni o‘rganadi."},
 {id:24,title:"Движение вверх",year:2017,rating:7.5,language:"Rus",genre:["Drama","Sport"],poster:null,desc:"Basketbol jamoasining g‘alaba sari intilishi haqidagi sport dramasi."}
];

const IMAGE_BASE = "https://image.tmdb.org/t/p/";
const FALLBACK = "https://placehold.co/500x750/171d2a/ffffff?text=CINEMA+UZ";
const imageUrl = (path, size="w500") => path ? IMAGE_BASE + size + path : FALLBACK;

const grid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const emptyState = document.getElementById("emptyState");
let filter = "Barchasi";
let searchText = "";
let visible = 15;
let favorites = JSON.parse(localStorage.getItem("cinemaFavorites") || "[]");

function toast(message){
  const box=document.getElementById("toast");
  box.textContent=message;
  box.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer=setTimeout(()=>box.classList.remove("show"),2200);
}

function getMovies(){
  let list=movies.filter(m=>{
    const haystack=(m.title+" "+m.language+" "+m.genre.join(" ")).toLowerCase();
    const textMatch=haystack.includes(searchText.toLowerCase());
    let filterMatch=true;
    if(filter==="Sevimlilar") filterMatch=favorites.includes(m.id);
    else if(["O‘zbek","Rus","Jahon"].includes(filter)) filterMatch=m.language===filter;
    else if(filter==="Serial") filterMatch=m.type==="Serial";
    else if(filter!=="Barchasi") filterMatch=m.genre.includes(filter);
    return textMatch&&filterMatch;
  });
  if(sortSelect.value==="rating") list.sort((a,b)=>b.rating-a.rating);
  if(sortSelect.value==="newest") list.sort((a,b)=>b.year-a.year);
  if(sortSelect.value==="az") list.sort((a,b)=>a.title.localeCompare(b.title));
  return list;
}

function render(){
  const list=getMovies();
  grid.innerHTML=list.slice(0,visible).map(m=>`
    <article class="movie-card" data-id="${m.id}" tabindex="0">
      <div class="poster">
        <img src="${imageUrl(m.poster)}" alt="${m.title} posteri" loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK}'">
        <span class="badge">${m.language}</span>
        <button class="fav ${favorites.includes(m.id)?"saved":""}" data-fav="${m.id}" aria-label="Sevimlilarga qo‘shish">${favorites.includes(m.id)?"♥":"♡"}</button>
        <span class="score">★ ${m.rating.toFixed(1)}</span>
      </div>
      <h3>${m.title}</h3>
      <div class="movie-meta"><span>${m.year} · ${m.genre[0]}</span><span>${m.type||"Film"}</span></div>
    </article>
  `).join("");
  document.getElementById("resultCount").textContent=`${list.length} ta kino topildi`;
  emptyState.hidden=list.length!==0;
  document.getElementById("loadMore").hidden=visible>=list.length||list.length===0;
}

function setFilter(value){
  filter=value;visible=15;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===value));
  render();
}

grid.addEventListener("click",e=>{
  const fav=e.target.closest("[data-fav]");
  if(fav){
    e.stopPropagation();
    const id=Number(fav.dataset.fav);
    favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
    localStorage.setItem("cinemaFavorites",JSON.stringify(favorites));
    render();
    toast(favorites.includes(id)?"Sevimlilarga qo‘shildi":"Sevimlilardan olib tashlandi");
    return;
  }
  const card=e.target.closest(".movie-card");
  if(card) openMovie(Number(card.dataset.id));
});

grid.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&e.target.classList.contains("movie-card")) openMovie(Number(e.target.dataset.id));
});

document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
searchInput.addEventListener("input",()=>{searchText=searchInput.value.trim();visible=15;render()});
sortSelect.addEventListener("change",render);
document.getElementById("loadMore").addEventListener("click",()=>{visible+=9;render()});
document.getElementById("resetBtn").addEventListener("click",()=>{
  searchInput.value="";searchText="";sortSelect.value="popular";setFilter("Barchasi");
});

function openModal(id){document.getElementById(id).classList.add("open");document.body.style.overflow="hidden"}
function closeModal(id){document.getElementById(id).classList.remove("open");document.body.style.overflow=""}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-bg").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal-bg.open").forEach(m=>closeModal(m.id))});

function openMovie(id){
  const m=movies.find(x=>x.id===id);
  if(!m)return;
  const img=document.getElementById("detailImage");
  img.src=imageUrl(m.poster);
  img.onerror=()=>img.src=FALLBACK;
  document.getElementById("detailMeta").textContent=`${m.language} · ${m.type||"Film"} · ${m.year}`;
  document.getElementById("detailTitle").textContent=m.title;
  document.getElementById("detailRating").textContent=`★ ${m.rating.toFixed(1)} / 10`;
  document.getElementById("detailDescription").textContent=m.desc;
  document.getElementById("detailGenres").innerHTML=m.genre.map(g=>`<span>${g}</span>`).join("");
  openModal("movieModal");
}

document.getElementById("loginBtn").addEventListener("click",()=>openModal("loginModal"));
document.getElementById("loginForm").addEventListener("submit",e=>{
  e.preventDefault();
  const fd=new FormData(e.target);
  const user={name:fd.get("name"),email:fd.get("email")};
  localStorage.setItem("cinemaUser",JSON.stringify(user));
  document.getElementById("loginBtn").textContent=user.name.split(" ")[0];
  e.target.reset();closeModal("loginModal");toast("Xush kelibsiz, "+user.name+"!");
});
const savedUser=JSON.parse(localStorage.getItem("cinemaUser")||"null");
if(savedUser)document.getElementById("loginBtn").textContent=savedUser.name.split(" ")[0];

document.getElementById("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("cinemaTheme",document.body.classList.contains("light")?"light":"dark");
});
if(localStorage.getItem("cinemaTheme")==="light")document.body.classList.add("light");

document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{
  document.getElementById("nav").classList.remove("open");
  if(a.dataset.filterLink)setFilter(a.dataset.filterLink);
}));

document.getElementById("watchBtn").addEventListener("click",()=>toast("Demo katalog: film ijrosi ulanmagan."));

// CAROUSEL
const featuredIds=[1,2,3,7,4,12];
let slideIndex=0;
let slideTimer;
const featured=featuredIds.map(id=>movies.find(m=>m.id===id)).filter(Boolean);

function showSlide(index){
  slideIndex=(index+featured.length)%featured.length;
  const m=featured[slideIndex];
  const img=document.getElementById("slideImage");
  img.src=imageUrl(m.poster,"w780");
  img.onerror=()=>img.src=FALLBACK;
  img.alt=m.title+" posteri";
  document.getElementById("slideTitle").textContent=m.title;
  document.getElementById("slideMeta").textContent=`${m.year}  ·  ★ ${m.rating.toFixed(1)}  ·  ${m.genre.join(", ")}`;
  document.getElementById("slideDescription").textContent=m.desc;
  document.getElementById("slideCategory").textContent=m.language.toUpperCase()+" KINOSI";
  document.getElementById("slideNumber").textContent=`${String(slideIndex+1).padStart(2,"0")} / ${String(featured.length).padStart(2,"0")}`;
  document.querySelectorAll("#carouselDots button").forEach((b,i)=>b.classList.toggle("active",i===slideIndex));
}
function resetSlideTimer(){clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(slideIndex+1),5500)}
document.getElementById("carouselDots").innerHTML=featured.map((_,i)=>`<button aria-label="${i+1}-slayd" data-dot="${i}"></button>`).join("");
document.getElementById("carouselDots").addEventListener("click",e=>{
  const dot=e.target.closest("[data-dot]");
  if(dot){showSlide(Number(dot.dataset.dot));resetSlideTimer()}
});
document.getElementById("prevSlide").addEventListener("click",()=>{showSlide(slideIndex-1);resetSlideTimer()});
document.getElementById("nextSlide").addEventListener("click",()=>{showSlide(slideIndex+1);resetSlideTimer()});
document.getElementById("slideDetails").addEventListener("click",()=>openMovie(featured[slideIndex].id));
showSlide(0);resetSlideTimer();

render();
