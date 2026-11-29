/* Contact page: builds a ready-to-send message and copies it.
   To send straight from the website, connect this form to your email or form service. */
(function(){
  var form=document.getElementById('enquiry');if(!form)return;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(id){return document.getElementById(id).value.trim()};
    var msg='Name: '+(g('fName')||'-')+'\nNeed: '+g('fType')+'\nTechnology: '+(g('fTech')||'-')+'\nDetails: '+(g('fMsg')||'-');
    var out=document.getElementById('out');out.textContent=msg;out.classList.add('show');
    try{navigator.clipboard.writeText(msg).then(function(){out.textContent=msg+'\n\n(Copied. Paste it in an email to us.)'},function(){})}catch(err){}
  });
})();
