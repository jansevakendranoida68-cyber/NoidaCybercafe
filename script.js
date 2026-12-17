// SERVICE DATA: Edit these arrays to add, remove or rename the listed services.
const categories=[
["🪪","PAN Card Services",["New PAN Card","PAN Card Correction","PAN Reprint","PAN Status Enquiry"]],
["🏦","PF & Employee Services",["PF Withdrawal Assistance","PF Claim Assistance","PF KYC Guidance","UAN Related Assistance","EPFO Claim Status Guidance"]],
["🆔","Aadhaar Assistance",["Aadhaar Mobile Number Update Guidance","Aadhaar Address Update Guidance"]],
["📜","Certificates & Registrations",["Income Certificate Application","Caste Certificate Application","Domicile Certificate Application","Life Certificate Assistance","MSME / Udyam Registration Assistance"]],
["💸","Banking & Money Services",["Money Transfer","Money Withdrawal","AEPS Banking (where authorised)","Balance Enquiry (where authorised)"]],
["🖨️","Printing, Scanning & Copies",["Black & White Printout","Colour Printout","Photocopy","Document Scanning","Email / Document Print"]],
["📷","Photo & Frame Services",["Passport Size Photo","Postcard Size Photo","Glossy Photo Print","Photo Enlargement","Photo Frame Print"]],
["💳","PVC, ID & Lamination",["PVC Card Printing","ID Card Printing","Lamination Card","Document Lamination","Card Lamination"]],
["🎓","Student Services",["School Admission Form","College Admission Form","Exam Form","Scholarship Form","Admit Card Download","Result Download","Online Registration Form"]],
["📝","Online Forms & Applications",["Government Job Application","Recruitment Form","Entrance Exam Form","University Form","Application Form Filling","Online Appointment Assistance"]],
["💼","Business & Work Services",["Resume / CV Making","Biodata Typing","Hindi Typing","English Typing","MSME Certificate Assistance","Udyam Certificate Download"]],
["🚆","Travel & Booking Assistance",["Train Ticket Enquiry","Bus Ticket Enquiry","Flight Ticket Enquiry","Travel Form Assistance"]],
["⚡","Bills & Digital Utilities",["Electricity Bill Payment (where available)","Water Bill Payment (where available)","Mobile Recharge","DTH Recharge","Online Bill Payment Assistance"]],
["📂","Document & Digital Help",["PDF Merge / Split","PDF Compress","Document Format Conversion","Online Document Upload","Email Account Assistance","Form Print & Download"]]
];
// RENDER SERVICES: Builds the category accordions from the data above.
const grid=document.getElementById("categoryGrid");
categories.forEach(([icon,title,items])=>{const d=document.createElement("details");d.className="category";const s=document.createElement("summary");s.innerHTML=`<span><span class="cat-icon">${icon}</span>${title}</span>`;const list=document.createElement("div");list.className="service-list";items.forEach(item=>{const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=item;b.addEventListener("click",()=>openService(item));list.appendChild(b)});d.append(s,list);grid.appendChild(d)});
// ENQUIRY MODAL: Opens the selected service and prepares the enquiry form.
let selectedService="";const modal=document.getElementById("serviceModal");
function openService(name){selectedService=name;document.getElementById("modalTitle").textContent=name;const notes={
"PAN Card Services":"Commonly requested: identity, address and date-of-birth proof as accepted for the chosen PAN application. Exact documents depend on applicant type and current Protean/UTIITSL rules.",
"PF Services":"Keep your UAN and relevant KYC details ready. Claim type, eligibility and EPFO records determine the documents required. Never share your password or OTP.",
"Aadhaar Assistance":"Aadhaar updates must be completed through an authorised UIDAI channel/centre. Available update options and supporting documents depend on UIDAI rules. Do not share OTPs here."
};document.getElementById("docNote").textContent=notes[name]||"Exact documents, fees and eligibility depend on the selected service and current official rules. Contact us first; our team will confirm what is required. Please do not share OTPs, passwords or bank PINs.";modal.classList.add("show");document.getElementById("customerName").focus()}
document.querySelectorAll("[data-service]").forEach(b=>b.addEventListener("click",()=>openService(b.dataset.service)));
document.getElementById("closeModal").addEventListener("click",()=>modal.classList.remove("show"));modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});
// WHATSAPP SUBMISSION: Opens WhatsApp with the visitor-reviewed enquiry message.
document.getElementById("enquiryForm").addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("customerName").value.trim(),phone=document.getElementById("customerPhone").value.trim(),email=document.getElementById("customerEmail").value.trim(),address=document.getElementById("customerAddress").value.trim(),note=document.getElementById("customerNote").value.trim();const message=`Hello Cyber Cafe Noida,%0A%0AI want to enquire about: ${encodeURIComponent(selectedService)}%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AEmail: ${encodeURIComponent(email||"Not provided")}%0AArea/Address: ${encodeURIComponent(address||"Not provided")}%0ADetails: ${encodeURIComponent(note||"Not provided")}%0A%0APlease contact me.`;
window.open("https://wa.me/917053658240?text="+message,"_blank","noopener");});
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
// SCROLL ANIMATION: Reveals cards as they enter the viewport.
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".reveal,.service-card").forEach(el=>observer.observe(el));


// DAILY NOTICE: Reveal smoothly, refresh the fixed image URL, and provide an accessible full-screen viewer.
const noticeEntrance=document.querySelector(".notice-entrance");
const noticeImage=document.getElementById("dailyNoticeImage");
const noticeOpenButton=document.getElementById("openNoticeViewer");
const noticeLightbox=document.getElementById("noticeLightbox");
const noticeLightboxImage=document.getElementById("noticeLightboxImage");
const noticeCloseButton=document.getElementById("closeNoticeViewer");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A fresh query string avoids a stale browser-cached copy after the daily file is replaced.
const dailyNoticePath="images/daily-notice.jpg";
const freshDailyNoticePath=`${dailyNoticePath}?v=${Date.now()}`;
noticeImage.src=freshDailyNoticePath;
noticeLightboxImage.src=freshDailyNoticePath;

if(noticeEntrance){
  if(reduceMotion){
    noticeEntrance.classList.add("is-visible");
  }else if("IntersectionObserver" in window){
    const noticeObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          noticeObserver.unobserve(entry.target);
        }
      });
    },{threshold:.16});
    noticeObserver.observe(noticeEntrance);
  }else{
    noticeEntrance.classList.add("is-visible");
  }
}

noticeImage.addEventListener("error",()=>noticeOpenButton.classList.add("notice-image-missing"));
noticeImage.addEventListener("load",()=>noticeOpenButton.classList.remove("notice-image-missing"));

let noticePreviousFocus=null;
function openNoticeViewer(){
  if(!noticeLightbox||noticeOpenButton.classList.contains("notice-image-missing"))return;
  noticePreviousFocus=document.activeElement;
  noticeLightboxImage.src=noticeImage.currentSrc||noticeImage.src;
  noticeLightbox.classList.add("is-open");
  noticeLightbox.setAttribute("aria-hidden","false");
  document.body.classList.add("notice-viewer-open");
  noticeCloseButton.focus();
}
function closeNoticeViewer(){
  if(!noticeLightbox.classList.contains("is-open"))return;
  noticeLightbox.classList.remove("is-open");
  noticeLightbox.setAttribute("aria-hidden","true");
  document.body.classList.remove("notice-viewer-open");
  if(noticePreviousFocus&&typeof noticePreviousFocus.focus==="function")noticePreviousFocus.focus();
}
noticeOpenButton.addEventListener("click",openNoticeViewer);
noticeCloseButton.addEventListener("click",closeNoticeViewer);
noticeLightbox.addEventListener("click",event=>{
  if(event.target===noticeLightbox)closeNoticeViewer();
});
noticeLightboxImage.addEventListener("click",event=>event.stopPropagation());
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")closeNoticeViewer();
});
