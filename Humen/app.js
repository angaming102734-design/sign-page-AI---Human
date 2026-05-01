let text1 =document.getElementById('text1')

let menSign =document.getElementById ('menSign')

let email =document.getElementById('email-1')

// let signup ( 

    function Submint() {
     let email = document.getElementById('email').value;
     let Password1= document.getElementById('Password1').value;     
     let name = document.getAnimations('name').value; 

  if(name === '' ||  email === '' || Password1 === ''){
     document.getElementById('Gen z').innerText='⚠️ All fields required!';
     return;
  }

    let obj1 ={
     emai1 :email,
     password :Password1,
     name : name,
     role: 'VIP',
      balance: 10000,
      perks: ['Premium Signals', 'Fast Withdraw', 'Exclusive Deals'],
    };
    localStorage.setItem('obj1' ,JSON.stringify(obj1));

    function Submint() {
        document.getElementById('Msg').innerText ='VIP Go Gaya Bro 💎' 
        document.getElementById('Gen z').innerText ='Wa bhai Gen z ho na 👑'
    }


 document.getElementById('Msg').innerText = '🔥 VIP Account Created!';
    document.getElementById('Gen z').innerText = '👑 Welcome VIP Member';
console.log('VIP USER:', vipUser);

    localStorage.setItem('obj1', JSON.stringify(obj1));
window.onload =function () {
    let data  =localStorage.getItem('obj1');
    if(data){
        let user =JSON.parse(data);
    document.getElementById('Msg').innerText = '🔥Welcome to a Back Bro' + user.name;
    document.getElementById('Gen z').innerText = '💎 Ammer Bande a gai | Balance: $' +user.balance;
    } 
}

}